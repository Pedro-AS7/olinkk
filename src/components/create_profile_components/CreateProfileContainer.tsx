import { useState } from 'react'
import { validateUsername } from '../../utils/validation'
import { useAuth } from '../../context/useAuth'
import UsernameInput from './UsernameInput'
import { useNavigate } from 'react-router-dom'
import { firestoreService } from '../../services/index'

export default function CreateProfileContainer() {
	const [username, setUsername] = useState('')
	const [loadingSave, setLoadingSave] = useState(false)
	const [isUsernameAvailable, setIsUsernameAvailable] = useState<boolean | null>(null)
	const { user } = useAuth()
	const navigate = useNavigate()

	async function handleSave() {
		const usernameError = validateUsername(username)

		if (usernameError || !isUsernameAvailable) {
			return
		}
		setLoadingSave(true)

		try {
			const res = firestoreService.setProfileUsername(user!.uid, username)

			if (!res) {
				alert('Failed to save profile')
				setLoadingSave(false)
			} else {
				navigate('/dashboard')
			}
		} catch {
			alert('Error connecting to server')
			setLoadingSave(false)
		}
	}

	return (
		<div className="bg-slate-100 min-h-screen mt-[80px] font-sans">
			<main className="max-w-4xl mx-auto p-6 sm:p-8 lg:p-10 space-y-10">
				<header className="text-center sm:text-left">
					<h1 className="text-4xl font-extrabold text-purple-600">Profile Settings</h1>
				</header>

				<section className="bg-white flex flex-col gap-5 rounded-3xl shadow-md border border-slate-200 p-8">
					<h2 className="text-xl font-bold text-slate-800">Your Username</h2>
					<p className="text-slate-500 mt-1 text-sm">This will be your public URL.</p>

					<UsernameInput
						username={username}
						setUsername={setUsername}
                        isUsernameAvailable={isUsernameAvailable}
						setIsUsernameAvailable={setIsUsernameAvailable}
					/>
					<button
						onClick={handleSave}
						className="bg-purple-600 text-white font-bold px-8 py-4 rounded-2xl hover:bg-purple-700 transition shadow-md hover:shadow-lg"
					>
						{loadingSave ? 'Saving...' : 'Save'}
					</button>
				</section>
			</main>
		</div>
	)
}
