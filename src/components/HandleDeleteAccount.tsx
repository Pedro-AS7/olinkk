import React, { useState, useEffect } from 'react'
import { getAuth } from 'firebase/auth'
import { deleteCurrentUser } from '../utils/deleteCurrentUser'
import LoadingSpinner from './LoadingSpinner'
import { firestoreService } from '../services'

export default function HandleDeleteAccount() {
	const [provider, setProvider] = useState<string | null>(null)
	const [email, setEmail] = useState('')
	const [password, setPassword] = useState('')
	const [loading, setLoading] = useState(false)
	const [error, setError] = useState<string | null>(null)
	const [success, setSuccess] = useState(false)
	const [userId, setUserId] = useState('')

	useEffect(() => {
		const auth = getAuth()
		const user = auth.currentUser

		if (user && user.providerData[0]) {
			setUserId(user?.uid)
			setProvider(user.providerData[0].providerId)
		}
	}, [])

	const handleDelete = async (e?: React.FormEvent) => {
		if (e) e.preventDefault()
		setError(null)
		setSuccess(false)
		setLoading(true)

		try {
			if (provider === 'password') {
				await deleteCurrentUser(email, password)
			} else {
				await deleteCurrentUser()
			}
			await firestoreService.deleteUserData(userId)
			setSuccess(true)
		} catch (err: any) {
			setError(err.message || 'Erro ao excluir a conta.')
		} finally {
			setLoading(false)
		}
	}

	if (!provider) {
		return <LoadingSpinner />
	}

	return (
		<div className="w-screen h-screen flex justify-center items-center fixed top-0 left-0 bg-gray-300/20 p-5">
			<div className="max-w-md mx-auto bg-white shadow-lg rounded-2xl p-6 space-y-4 border border-gray-200">
				<h2 className="text-xl font-semibold text-center text-gray-800">Delete account</h2>

				{provider === 'password' ? (
					<form onSubmit={handleDelete} className="space-y-4">
						<div>
							<label className="block text-sm font-medium text-gray-700">Email</label>
							<input
								type="email"
								value={email}
								onChange={(e) => setEmail(e.target.value)}
								className="w-full mt-1 px-3 py-2 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none"
								required
							/>
						</div>

						<div>
							<label className="block text-sm font-medium text-gray-700">Password</label>
							<input
								type="password"
								value={password}
								onChange={(e) => setPassword(e.target.value)}
								className="w-full mt-1 px-3 py-2 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none"
								required
							/>
						</div>

						<button
							type="submit"
							disabled={loading}
							className="w-full bg-purple-600 text-white py-2 rounded-lg hover:bg-purple-700 transition disabled:opacity-50"
						>
							{loading ? 'Deleting...' : 'Delete account'}
						</button>
					</form>
				) : (
					<div className="space-y-4 text-center">
						<p className="text-gray-700">
							You are logged in with <strong>Google</strong>. Click below to confirm deletion of your
							account.
						</p>
						<button
							onClick={() => handleDelete()}
							disabled={loading}
							className="w-full bg-red-600 text-white py-2 rounded-lg hover:bg-red-700 transition disabled:opacity-50"
						>
							{loading ? 'Deleting...' : 'Confirm deletion'}
						</button>
					</div>
				)}

				{error && <p className="text-red-500 text-sm text-center">{error}</p>}
				{success && <p className="text-green-600 text-sm text-center">Account successfully deleted!</p>}
			</div>
		</div>
	)
}
