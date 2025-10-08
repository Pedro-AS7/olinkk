import * as functions from 'firebase-functions/v1'
import * as admin from 'firebase-admin'
import Unprofane from 'unprofane'
import { UserRecord } from 'firebase-admin/auth'
import * as cookie from 'cookie'

if (!admin.apps.length) {
	admin.initializeApp()
}

const db = admin.firestore()
const unprofane = new Unprofane()

interface UserUrl {
	id: string
	originalUrl: string
	shortUrl: string
	createdAt: string
	clicks: number
}

interface DataUrl {
	originalUrl: string
	shortenUrl: string
	uid: string
	captchaToken: string
}

interface UserDocument {
	email: string | undefined
	accountName: string | null
	username: string | null
	createdAt: admin.firestore.FieldValue
}

interface UserUrlWithUsage extends UserUrl {
	usageCount?: number
}

export const createNewUserDocument = functions.auth.user().onCreate(async (user: UserRecord): Promise<void> => {
	functions.logger.info('Novo usuário criado:', {
		email: user.email,
		uid: user.uid,
	})

	const userRef = db.collection('users').doc(user.uid)

	const newUser: UserDocument = {
		email: user.email,
		accountName: user.displayName || null,
		username: null,
		createdAt: admin.firestore.FieldValue.serverTimestamp(),
	}

	await userRef.set(newUser)
})

export const shortenUrl = functions
	.runWith({ secrets: ['RECAPTCHA_SECRET'] })
	.https.onCall(async (data: DataUrl, context): Promise<{userUrl?: UserUrl, limitReach: boolean}> => {
		const { originalUrl, shortenUrl, uid } = data

		if (!originalUrl || !shortenUrl) {
			throw new functions.https.HttpsError('invalid-argument', 'originalUrl and shortenUrl required')
		}

		if (unprofane.check(shortenUrl)) {
			throw new functions.https.HttpsError('invalid-argument', 'Shorten URL contain inapropriate words')
		}

		try {

			const rawHeaders = context.rawRequest.headers

			const ip =
				(rawHeaders['x-forwarded-for'] as string)?.split(',')[0].trim() ||
				context.rawRequest.socket.remoteAddress ||
				'unknown'

			const cookies = rawHeaders.cookie ? cookie.parse(rawHeaders.cookie) : {}
			let userToken = cookies.userToken

			if (!userToken) {
				userToken = uid || Math.random().toString(36).substring(2)
			}
			const today = new Date().toISOString().split('T')[0]

			const usageDocRef = db.collection('usageLimits').doc(`${ip}_${userToken}_${today}`)
			const usageDoc = await usageDocRef.get()

			let count = 0
			if (usageDoc.exists) {
				count = usageDoc.data()?.count || 0
			}

			const MAX_LIMIT = 30 

			if (count >= MAX_LIMIT) {
				return { limitReach: true}
			}

			const docRef = await db.collection('urls').add({
				originalUrl,
				shortUrl: shortenUrl,
				userRef: uid || null,
				createdAt: admin.firestore.Timestamp.now(),
				clicks: 0,
			})

			await usageDocRef.set({ count: count + 1 }, { merge: true })

			const docSnap = await docRef.get()
			if (!docSnap.exists) {
				throw new functions.https.HttpsError('not-found', 'Documento não encontrado após criação')
			}

			const docData = docSnap.data() as any

			const url: UserUrlWithUsage = {
				id: docSnap.id,
				originalUrl: docData.originalUrl,
				shortUrl: docData.shortUrl,
				clicks: docData.clicks,
				createdAt: docData.createdAt.toDate().toLocaleDateString('en-US'),
				usageCount: count + 1,
			}

			return {userUrl: url, limitReach: false}
		} catch (err: any) {
			throw new functions.https.HttpsError('internal', 'Failed to create shorten url: ' + err.message)
		}
	})

export const redirect = functions.https.onRequest(async (request, response) => {
	const shortUrlPath = request.path.substring(1)

	if (!shortUrlPath) {
		response.status(404).json({ error: 'URL not found' })
		return
	}

	const firestoreShortUrl = shortUrlPath

	console.log(`Buscando pela shortUrl: ${firestoreShortUrl}`)

	try {

		const snapshot = await db.collection('urls').where('shortUrl', '==', firestoreShortUrl).limit(1).get()

		if (snapshot.empty) {
			console.log('Nenhum documento encontrado.')
			response.status(404).json({ error: 'URL not found' })
			return
		}

		const urlDoc = snapshot.docs[0]
		const urlData = urlDoc.data()

		if (!urlData || !urlData.originalUrl) {
			console.error("Documento encontrado, mas falta o campo 'originalUrl'.", urlDoc.id)
			response.status(500).json({ error: 'Dados da URL inválidos no banco de dados.' })
			return
		}

		console.log(`Redirecionando para: ${urlData.originalUrl}`)

		urlDoc.ref.update({ clicks: admin.firestore.FieldValue.increment(1) })

		response.redirect(302, urlData.originalUrl)
	} catch (error) {
		console.error('Erro ao redirecionar URL:', error)
		response.status(500).json({ error: 'Erro interno ao processar a URL.' })
	}
})
