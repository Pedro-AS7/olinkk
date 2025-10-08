import { app } from '../firebase/config'
import {
	addDoc,
	collection,
	deleteDoc,
	doc,
	DocumentSnapshot,
	getDoc,
	getDocs,
	getFirestore,
	orderBy,
	query,
	updateDoc,
	where,
} from 'firebase/firestore'
import type { Timestamp } from 'firebase/firestore/lite'

interface UrlDoc {
	originalUrl: string
	shortUrl: string
	createdAt: Timestamp 
	clicks: number
	userRef: string
}

export interface UserUrl {
	id: string
	originalUrl: string
	shortUrl: string
	createdAt: string 
	clicks: number
	usageCount?: number
}

export default class FirestoreRepository {
	db = getFirestore(app)

	async getUserDoc(userId: string): Promise<DocumentSnapshot> {
		try {
			const docRef = doc(this.db, 'users', userId)
			const docSnap = await getDoc(docRef)
			return docSnap
		} catch (err) {
			console.log('erorr: ' + err)
			throw new Error('Firebase: failed to get user document. Error: ' + err)
		}
	}

	async createUserUrlDoc(originalUrl: string, shortenUrl: string, userRef: string): Promise<UserUrl> {
		try {
			const docRef = await addDoc(collection(this.db, 'urls'), {
				originalUrl,
				shortUrl: shortenUrl,
				userRef,
				createdAt: new Date(),
				clicks: 0,
			})
			const docSnap = await getDoc(docRef)

			if (!docSnap.exists()) {
				throw new Error('Documento não encontrado após criação!')
			}

			const data = docSnap.data() as UrlDoc

			const url: UserUrl = {
				id: docSnap.id,
				originalUrl: data.originalUrl,
				shortUrl: data.shortUrl,
				clicks: data.clicks,
				createdAt: data.createdAt.toDate().toLocaleDateString('en-US'),
			}
			return url
		} catch (err) {
			throw new Error('Firestore: failed to create shorten url. Error: ' + err)
		}
	}

	async createCommonUrlDoc(originalUrl: string, shortenUrl: string): Promise<void> {
		try {
			await addDoc(collection(this.db, 'urls'), {
				originalUrl: originalUrl,
				shortUrl: shortenUrl,
				createdAt: new Date(),
				clicks: 0,
			})
		} catch (err) {
			throw new Error('Firebase: failed to create common url doc. Error: ' + err)
		}
	}

	async getUserData(userId: string): Promise<{ username: string; links: UserUrl[] }> {
		try {
			const docRef = doc(this.db, 'users', userId)
			const docSnap = await getDoc(docRef)
			if (!docSnap) {
				console.log('User not found')
				throw new Error('Firestore: user not found')
			}
			const { username, links } = docSnap.data()!
			return { username, links }
		} catch (err) {
			throw new Error('Firestore: failed to get user data. Error: ' + err)
		}
	}

	async setProfileUsername(userId: string, username: string): Promise<void> {
		try {
			await updateDoc(doc(this.db, 'users', userId), { username })
		} catch (err) {
			throw new Error('Firestore: failed to set profile username. Error: ' + err)
		}
	}

	async findUsername(username: string) {
		try {
			const q = query(collection(this.db, 'users'), where('username', '==', username))
			const snapshot = await getDocs(q)
			return snapshot
		} catch (err) {
			throw new Error('Firebase: failed to get username. Error: ' + err)
		}
	}

	async findShortUrl(customUrl: string) {
		try {
			const q = query(collection(this.db, 'urls'), where('shortUrl', '==', customUrl))
			const snapshot = await getDocs(q)
			return snapshot
		} catch (err) {
			throw new Error('Firebase: failed to find short url. Error: ' + err)
		}
	}

	async getUserUrlDocs(userId: string): Promise<UserUrl[]> {
		try {
			const q = query(collection(this.db, 'urls'), where('userRef', '==', userId), orderBy('createdAt', 'desc'))

			const snapshot = await getDocs(q)

			const urls: UserUrl[] = snapshot.docs.map((doc) => {
				const data = doc.data() as UrlDoc
				const { userRef, ...rest } = data

				return {
					id: doc.id,
					...rest,
					createdAt: data.createdAt.toDate().toLocaleDateString('en-US'),
				}
			})

			return urls
		} catch (err) {
			throw new Error('Firebase: failed to get user urls. Error: ' + err)
		}
	}

	async deleteUrlById(docId: string): Promise<void> {
		try {
			const docRef = doc(this.db, 'urls', docId)
			await deleteDoc(docRef)
		} catch (err) {
			throw new Error('Firebase: failed to delete url. Error: ' + err)
		}
	}

	async getShortUrlFromDb(shortUrl: string) {
		const q = query(collection(this.db, 'urls'), where('shortUrl', '==', shortUrl))
		const snapshot = await getDocs(q)

		if (snapshot.empty) {
			return null
		}

		const docToUpdate = snapshot.docs[0]

		const currentClicks = docToUpdate.data().clicks

		await updateDoc(docToUpdate.ref, {
			clicks: currentClicks + 1,
		})

		const urlData = docToUpdate.data()

		return urlData
	}

	async deleteUserData(userId: string) {
		try {
			const userDocRef = doc(this.db, 'users', userId)
			await deleteDoc(userDocRef)

			const urlsRef = collection(this.db, 'urls')
			const q = query(urlsRef, where('userRef', '==', userId))
			const querySnapshot = await getDocs(q)

			const batchDeletes: Promise<void>[] = []

			querySnapshot.forEach((docSnap) => {
				const urlRef = doc(this.db, 'urls', docSnap.id)
				batchDeletes.push(deleteDoc(urlRef))
			})

			await Promise.all(batchDeletes)
		} catch (error) {
			throw new Error('Firebase: failed to delete user data. Error: ' + error)
		}
	}
}
