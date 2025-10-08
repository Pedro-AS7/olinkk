import { useEffect, useState } from 'react'
import { useAuth } from '../../context/useAuth'
import DashboardShortenerInput from './DashboardShortenerInput'
import ShortUrlResult from '../home_components/ShortUrlView'
import DashboardLinksList from './DashboardLinksList'
import { firestoreService } from '../../services/index'
import type { UserUrl } from '../../repository/FirestoreRepository'

export default function DashboardContainer() {
	const { user } = useAuth()
	const [shortUrl, setShortUrl] = useState('')
	const [username, setUsername] = useState('')
	const [linksData, setLinksData] = useState<UserUrl[] | null>(null)
	const [isLoading, setIsLoading] = useState(false)
    const [isLimitReached, setIsLimitReached] = useState(false)

	async function getLinks() {
		const linksData = await firestoreService.getUserUrls(user!.uid)
		setLinksData(linksData)
	}

	useEffect(() => {
		async function getUserData() {
			if (user) {
				const userData = await firestoreService.getUserData(user.uid)
				if (userData) {
					setUsername(userData.username)
				}
			}
		}
		getUserData()
		getLinks()
	}, [])

	const handleShortenUrl = (longUrl: string, shortCode: string) => {
		setIsLoading(true)
		setTimeout(async () => {
			const generatedUrl = shortCode
			const shortUrl = `olinkk.com/${generatedUrl}`
			const createShortUrlOnDb = await firestoreService.createUserUrl(longUrl, generatedUrl, user!.uid)

			if (createShortUrlOnDb?.limitReach) {
				setIsLoading(false)
				setIsLimitReached(true)
			} else if (createShortUrlOnDb) {
				const url = {
					id: createShortUrlOnDb.userUrl.id,
					originalUrl: createShortUrlOnDb.userUrl.originalUrl,
					shortUrl: createShortUrlOnDb.userUrl.shortUrl,
					createdAt: createShortUrlOnDb.userUrl.createdAt,
					clicks: createShortUrlOnDb.userUrl.clicks,
				}
				setIsLoading(false)
				setLinksData((prev) => (prev ? [url, ...prev] : [url]))
				setShortUrl(shortUrl)
			} else {
				setIsLoading(false)
				alert('Failed to create shorten url')
			}
		}, 100)
		getLinks()
	}

	return (
		<main className="min-h-screen max-w-screen grid grid-rows-[auto_2fr_4fr] border-0 gap-5 items-center px-4 lg:px-50 py-10 mt-[80px]">
			{isLimitReached ? (
				<div className="w-screen h-screen flex justify-center items-center bg-gray-500/20  shadow-md rounded-3xl fixed top-0 left-0 ">
					<div className="w-[90%] lg:w-[30%] h-[20%] lg:h-[30%] gap-5 flex flex-col p-5 justify-center items-center shadow-xl rounded-3xl bg-white ">
						<h1 className="font-bold text-lg text-gray-500 text-center">
							You have exceeded the daily limit! Come back tomorrow.
						</h1>
						<div className=" w-full flex justify-center">
							<button
								onClick={() => setIsLimitReached(false)}
								className="w-[50%] py-2 rounded-lg text-white font-bold bg-gray-400"
							>
								Ok
							</button>
						</div>
					</div>
				</div>
			) : null}

			<h1 className="w-full py-5 text-2xl font-semibold text-gray-600">
				Wellcome <span className="block text-4xl text-purple-600">{username}</span>
			</h1>
			<section className="max-w-[100%] min-h-[100%] py-2 px-4 lg:px-10 flex flex-col justify-center gap-3 rounded-2xl shadow-sm border border-slate-200 mb-8">
				{!shortUrl ? (
					<DashboardShortenerInput isLoading={isLoading} onShorten={handleShortenUrl} username={username} />
				) : (
					<ShortUrlResult toggleWidth={true} shortUrl={shortUrl} onShortenAnother={() => setShortUrl('')} />
				)}
			</section>

			<DashboardLinksList linksData={linksData} setLinksData={setLinksData} />
		</main>
	)
}
