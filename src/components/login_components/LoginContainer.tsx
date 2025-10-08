import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
	signInWithEmailAndPassword,
	signInWithPopup,
	type UserCredential,
	getAdditionalUserInfo,
	createUserWithEmailAndPassword,
	GoogleAuthProvider,

} from 'firebase/auth'
import { auth } from '../../firebase/config'
import SocialButton from './SocialButton'
import { Eye, EyeOff } from 'lucide-react'

export default function LoginContainer({ action }: { action: boolean }) {
	const [email, setEmail] = useState('')
	const [password, setPassword] = useState('')
	const [error, setError] = useState<string | null>(null)
	const [isLoading, setIsLoading] = useState(false)
	const [isLoginView, setIsLoginView] = useState(action)
	const [showPassword, setShowPassword] = useState(false)
	const navigate = useNavigate()

	const handleAuthAction = async (action: Promise<UserCredential>) => {
		setIsLoading(true)
		setError(null)
		try {
			const result = await action
			const user = result.user
			const userInfo = getAdditionalUserInfo(result)

			if (userInfo?.isNewUser) {
				navigate('/userinfo')
			} else if (user) {
				navigate('/dashboard')
			}
		} catch (error: any) {
			console.error('Erro de autenticação:', error)
			switch (error.code) {
				case 'auth/user-not-found':
					setError('No user found with this email.')
					break
				case 'auth/wrong-password':
					setError('Incorrect password. Please try again.')
					break
				case 'auth/invalid-email':
					setError('The email format is invalid.')
					break
				case 'auth/account-exists-with-different-credential':
					setError('An account already exists with the same email but with a different login method.')
					break
				case 'auth/popup-closed-by-user':
					setError('The authentication popup was closed before completion.')
					break
				case 'auth/email-already-in-use':
					setError('This email is already in use by another account.')
					break
				case 'auth/weak-password':
					setError('The password is too weak. It must be at least 6 characters long.')
					break
				default:
					setError('An error occurred while trying to log in. Please try again.')
			}
		} finally {
			setIsLoading(false)
		}
	}

	const handleEmailPasswordSignIn = () => {
		if (!email || !password) {
			setError('Por favor, preencha o e-mail e a senha.')
			return
		}
		handleAuthAction(signInWithEmailAndPassword(auth, email, password))
	}

	const handleEmailPasswordSignUp = () => {
		if (!email || !password) {
			setError('Por favor, preencha o e-mail e a senha.')
			return
		}
		handleAuthAction(createUserWithEmailAndPassword(auth, email, password))
	}

	const handleFormSubmit = (e: React.FormEvent) => {
		e.preventDefault()
		if (isLoginView) {
			handleEmailPasswordSignIn()
		} else {
			handleEmailPasswordSignUp()
		}
	}

	const handleGoogleSignIn = () => {
		const provider = new GoogleAuthProvider()
		handleAuthAction(signInWithPopup(auth, provider))
	}

	return (
		<div className="min-h-[100%] lg:w-full flex items-center justify-center">
			<div className="w-full max-w-md p-8 space-y-6 bg-white rounded-xl shadow-lg">
				<h2 className="text-3xl text-black font-bold text-center">{isLoginView ? 'Login' : 'Register'}</h2>

				{error && <p className="text-red-600 text-center bg-red-200/50 p-3 rounded-md">{error}</p>}

				<form onSubmit={handleFormSubmit} className="space-y-4">
					<div>
						<label htmlFor="email" className="block text-sm font-medium text-gray-600">
							Email
						</label>
						<input
							id="email"
							type="email"
							value={email}
							onChange={(e) => setEmail(e.target.value)}
							className="w-full px-3 py-2 mt-1 text-black bg-gray-200 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500"
							placeholder="Your email"
							required
						/>
					</div>
					<div>
						<label htmlFor="password" className="block text-sm font-medium text-gray-600">
							Password
						</label>
						<div className="relative w-full">
							<input
								id="password"
								type={showPassword ? 'text' : 'password'}
								value={password}
								onChange={(e) => setPassword(e.target.value)}
								className="w-full px-3 py-2 pr-10 mt-1 text-black bg-gray-200 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500"
								placeholder="Your password"
								required
							/>
							<button
								type="button"
								onClick={() => setShowPassword(!showPassword)}
								className="h-full absolute inset-y-[5%] right-3 flex items-center text-gray-600 hover:text-gray-900"
							>
								{showPassword ? <EyeOff size={20} /> : <Eye className="" size={20} />}
							</button>
						</div>
					</div>
					<button
						type="submit"
						disabled={isLoading}
						className="w-full py-3 font-semibold text-white bg-purple-600 rounded-2xl hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-purple-500 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
					>
						{isLoading ? 'Processing...' : isLoginView ? 'Login' : 'Sign Up'}
					</button>
				</form>

				<p className="text-center text-sm text-gray-400">
					{isLoginView ? "Don't have an account?" : 'Already have an account?'}
					<button
						type="button"
						onClick={() => {
							setIsLoginView(!isLoginView)
							navigate(isLoginView ? '/signup' : '/login')
						}}
						className="font-semibold text-blue-500 hover:underline ml-1 focus:outline-none"
					>
						{isLoginView ? 'Sign Up' : 'Login'}
					</button>
				</p>

				<div className="flex items-center justify-center space-x-2">
					<span className="h-px bg-gray-600 w-full"></span>
					<span className="text-gray-400 font-normal">or</span>
					<span className="h-px bg-gray-600 w-full"></span>
				</div>

				<div className="space-y-4">
					<SocialButton
						icon={<div className="rounded-full bg-gray-700 p-2"></div>}
						providerName="Google"
						onClick={handleGoogleSignIn}
						bgColor="bg-gray-200"
						hoverBgColor="hover:bg-gray-300"
					/>
				</div>
			</div>
		</div>
	)
}
