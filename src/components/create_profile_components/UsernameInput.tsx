import { useEffect, useState } from 'react'
import { AtSign } from 'lucide-react'
import { validateUsername } from '../../utils/validation'
import { firestoreService } from '../../services/index'

interface UsernameProps {
	username: string
	setUsername: React.Dispatch<React.SetStateAction<string>>
	isUsernameAvailable: boolean | null
	setIsUsernameAvailable: React.Dispatch<React.SetStateAction<boolean | null>>
}

export default function UsernameInput({
	username,
	setUsername,
	isUsernameAvailable,
	setIsUsernameAvailable,
}: UsernameProps) {
	const [loading, setLoading] = useState(false)
	const [isInvalid, setIsInvalid] = useState(false)
	const [usernameError, setUsernameError] = useState<string | null>(null)

	useEffect(() => {
		if (!username) {
			setIsUsernameAvailable(null)
			return
		}

		const debounce = setTimeout(async () => {
			const errorUsername = validateUsername(username)
			console.log('errorUsername: ' + errorUsername)
			if (errorUsername) {
				setIsInvalid(true)
				setUsernameError(errorUsername)
				return
			}
			setIsInvalid(false)
			setLoading(true)
			const checkAvailability = await firestoreService.getUsernameAvailability(username)
			setIsUsernameAvailable(checkAvailability)
			setLoading(false)
		}, 500)

		return () => clearTimeout(debounce)
	}, [username])

	return (
		<div className="mt-6">
			<label htmlFor="username" className="block text-sm font-medium text-slate-700 mb-2">
				Username
			</label>
			<div className="flex items-center rounded-xl overflow-hidden border border-slate-300 focus-within:ring-2 focus-within:ring-purple-500">
				<span className="px-3 text-slate-500 flex items-center">
					<AtSign size={18} />
				</span>
				<input
					type="text"
					id="username"
					value={username}
					onChange={(e) => setUsername(e.target.value.trim().toLowerCase())}
					placeholder="your-username"
					className="w-full px-3 py-2 focus:outline-none"
				/>
			</div>

			{loading && <p className="text-sm text-slate-500 mt-2">Checking availability...</p>}

			{isInvalid ? (
				<p className="text-sm text-red-600 mt-2">{usernameError}</p>
			) : !loading && isUsernameAvailable === true ? (
				<p className="text-sm text-green-600 mt-2">✅ Username available!</p>
			) : !loading && isUsernameAvailable === false ? (
				<p className="text-sm text-red-600 mt-2">❌ Username already taken.</p>
			) : null}
			<p className="text-xs text-slate-500 mt-2">
				Your public URL:{' '}
				<span className="text-purple-600 font-medium">olinkk.com/{username || 'username'}</span>
			</p>
		</div>
	)
}
