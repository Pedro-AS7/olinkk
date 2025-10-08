import validator from 'validator'
import { firestoreService } from '../services/index'


const notAllowedWords = ['login', 'dashboard', 'userinfo', 'signup']


export function validateUsername(username: string): string | null {
	if (!username.trim()) return 'Username is required.'
	if (username.length < 3) return 'Username must be at least 3 characters.'
	if (!/^[a-zA-Z0-9_-]+$/.test(username)) return 'Only letters, numbers, dashes and underscores are allowed.'
    if (notAllowedWords.includes(username)) {
		return 'word not allowed'
	}
	return null
}

export async function validateCustomUrl(customUrl: string): Promise<{ isValid: boolean; error: string }> {
	if (!customUrl.trim()) return { isValid: true, error: '' }
	if (customUrl.includes(' ')) return { isValid: false, error: 'Custom URL cannot contain spaces.' }
	if (customUrl.length < 3) return { isValid: false, error: 'Custom URL must be at least 3 characters.' }
	if (!/^[a-zA-Z0-9_/-]+$/.test(customUrl))
		return { isValid: false, error: 'Only letters, numbers, dashes, underscores and slash are allowed.' }
	if (customUrl.split('/').length - 1 > 1) return { isValid: false, error: 'Only 1 slash are allowed' }
	const data = await firestoreService.getCustomUrlAvailability(customUrl)
	if (!data) {
		console.log('vlidation: ' + data)
		return { isValid: false, error: 'not available' }
	}
	if (notAllowedWords.includes(customUrl)) {
		return { isValid: false, error: 'word not allowed'}
	}

	return { isValid: true, error: '' }
}

export function validateUrl(url: string): boolean {
	const validate = validator.isURL(url, {
		require_tld: true,
		require_protocol: true,
	})
	return validate ? true : false
}
