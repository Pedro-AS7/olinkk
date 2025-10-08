import { useState } from 'react'
import ShortenerForm from './ShortnerInput'
import ShortUrlResult from './ShortUrlView'
import { firestoreService } from '../../services/index'

export default function Shortener() {
	const [isUrlShortned, setIsUrlShortned] = useState<string | null>(null)

	function getUserToken(): string {
		let token = localStorage.getItem('userToken')
		if (!token) {
			token = Math.random().toString(36).substring(2) + Date.now().toString(36)
			localStorage.setItem('userToken', token)
		}
		return token
	}

	const handleShortenUrl = (originalUrl: string, customUrl: string) => {
		setTimeout(async () => {
			const generatedUrl = customUrl
			const shortUrl = `olinkk-redirector.web.app/${generatedUrl}`

			const userToken = getUserToken()

			const createShortUrlOnDb = await firestoreService.createCommonUrl(originalUrl, customUrl, userToken)
			if (createShortUrlOnDb.limitReach) {
				alert('You have exceeded the daily limit! Come back tomorrow')
			} else if (createShortUrlOnDb) {
				setIsUrlShortned(shortUrl)
			} else {
				alert('Failed to create shorten url! Try again.')
			}
		}, 300)
	}

	const handleShortenAnother = () => {
		setIsUrlShortned(null)
	}

	return (
		<main className="">
			<div className="max-w-screen flex flex-col items-center justify-center text-center px-4 pt-18 pb-24">
				{!isUrlShortned ? (
					<ShortenerForm onShorten={handleShortenUrl} />
				) : (
					<ShortUrlResult
						toggleWidth={false}
						shortUrl={isUrlShortned}
						onShortenAnother={handleShortenAnother}
					/>
				)}
			</div>
		</main>
	)
}
