import Footer from '../components/Footer'
import FeaturesSection from '../components/FeaturesSection'
import ShortenerContainer from '../components/home_components/ShortenerContainer'
import { useAuth } from '../context/useAuth'
import { useNavigate } from 'react-router-dom'
import { firestoreService } from '../services/index'

export default function Home() {
	const { user } = useAuth()
	const navigate = useNavigate()

	async function checkUserProfile() {
		if (user) {
			const location = await firestoreService.checkUserProfile(user.uid)
			console.log('location: ' + location)
			navigate(location)
		} else {
			navigate('/login')
		}
	}

	return (
		<div className="w-full min-h-screen mt-[80px] bg-gradient-to-b from-white via-purple-300 to-purple-100/60">
			<nav className="fixed top-0 left-0 w-full h-20 bg-white/80 backdrop-blur-md border-b border-slate-200 z-50">
				<div className="mx-auto max-w-[90%] flex h-full items-center justify-between">
					<div className="grid grid-cols-[auto_1fr] justify-center items-center">
						<a href="/">
							<img src="/olinkk.png" alt="" width={130} />
						</a>
					</div>

					<div className="flex w-fit text-sm lg:text-lg justify-end items-center gap-4">
						<h1
							onClick={checkUserProfile}
							className="cursor-pointer sm:block font-semibold text-slate-600 hover:text-purple-600 transition-colors"
						>
							Login
						</h1>
						<a
							href="/signup"
							className="px-2 lg:px-5 py-2.5 bg-purple-500 text-white font-semibold rounded-xl shadow-md hover:bg-purple-600 focus:outline-none focus:ring-2 focus:ring-purple-400 focus:ring-opacity-75 transition-all"
						>
							Sign Up Free
						</a>
					</div>
				</div>
			</nav>
			<ShortenerContainer />

			<FeaturesSection />

			<Footer />
		</div>
	)
}
