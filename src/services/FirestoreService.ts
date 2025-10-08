import FirestoreRepository, { type UserUrl } from '../repository/FirestoreRepository'
import { getFunctions, httpsCallable } from 'firebase/functions'

export default class FirestoreService {
	firestoreRepository: FirestoreRepository
	functions = getFunctions()
	shortenUrlFn = httpsCallable<
		{ originalUrl: string; shortenUrl: string; uid?: string; captchaToken?: string },
		{userUrl: UserUrl, limitReach: boolean}
	>(this.functions, 'shortenUrl')

	constructor(firestoreRepository: FirestoreRepository) {
		this.firestoreRepository = firestoreRepository
	}

	async checkUserProfile(userId: string): Promise<string> {
		try {
			const docSnap = await this.firestoreRepository.getUserDoc(userId)
			const data = docSnap.data()
			if (data && data.username) {
				console.log('testtttt')
				return '/dashboard'
			} else {
				console.log('testtttt22222222')
				return '/userinfo'
			}
		} catch (err) {
			console.log('testtttt3333333333: ' + err)
			return ''
		}
	}

	async getUserData(userId: string): Promise<{ username: string; links: UserUrl[] } | null> {
		try {
			const data = await this.firestoreRepository.getUserData(userId)
			return data
		} catch {
			return null
		}
	}

	async setProfileUsername(userId: string, username: string): Promise<boolean> {
		try {
			await this.firestoreRepository.setProfileUsername(userId, username)
			return true
		} catch {
			return false
		}
	}

	async getUsernameAvailability(username: string): Promise<boolean | null> {
		try {
			const data = await this.firestoreRepository.findUsername(username)
			if (!data.empty) {
				return false
			}
			return true
		} catch (err) {
			console.log('error checking username availability: ' + err)
			return null
		}
	}

	async getCustomUrlAvailability(customUrl: string): Promise<boolean> {
		try {
			const data = await this.firestoreRepository.findShortUrl(customUrl)
			console.log('data: ' + data)
			if (!data.empty) {
				return false
			}
			return true
		} catch {
			return false
		}
	}

	async createCommonUrl(originalUrl: string, shortenUrl: string, userToken: string): Promise<{ userUrl?: UserUrl, limitReach: boolean}> {
		try {
			const result = (await this.shortenUrlFn({ originalUrl, shortenUrl, uid: userToken })).data
			return result
		} catch (err: any) {
			return { limitReach: true}
		}
	}
	async createUserUrl(originalUrl: string, shortenUrl: string, userRef: string): Promise<{userUrl: UserUrl, limitReach: boolean} | null> {
		try {
			const result = (await this.shortenUrlFn({ originalUrl, shortenUrl, uid: userRef })).data
			return result
		} catch (err) {
			console.log('error: ' + err)
			return null
		}
	}

	async getUserUrls(userId: string): Promise<UserUrl[]> {
		const data = await this.firestoreRepository.getUserUrlDocs(userId)
		return data
	}

	async deleteUrlById(urlId: string): Promise<boolean> {
		try {
			await this.firestoreRepository.deleteUrlById(urlId)
			return true
		} catch {
			return false
		}
	}

    async deleteUserData(userId: string) {
            await this.firestoreRepository.deleteUserData(userId)
    }
}
