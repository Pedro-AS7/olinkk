import { useEffect, useState } from 'react'
import { Route, Routes } from 'react-router-dom'
import Login from './pages/LoginPage'
import Home from './pages/Home'
import { onAuthStateChanged} from 'firebase/auth'
import { auth } from './firebase/config'
import CreateProfile from './pages/CreateProfile'

import Dashboard from './pages/Dashboard'
import ProtectedRoute from './components/ProtectedRoute'
import LoadingSpinner from './components/LoadingSpinner'

function App() {
	const [isLoading, setIsLoading] = useState(true)

	useEffect(() => {

		const unsubscribe = onAuthStateChanged(auth, () => {
			setIsLoading(false)
		})

		return () => {
			unsubscribe()
		}
	}, [])

	if (isLoading) {
		return <LoadingSpinner/>
	}

	return (
		<>
			<main className="max-w-screen h-[100vh] grid grid-rows-[1fr]">
				<Routes>
					<Route path="/" element={<Home />} />
					<Route path="/login" element={<Login action={true} />} />
					<Route path="/signup" element={<Login action={false} />} />

					<Route
						path="/userinfo"
						element={
							<ProtectedRoute>
								<CreateProfile />
							</ProtectedRoute>
						}
					/>
					<Route
						path="/dashboard"
						element={
							<ProtectedRoute>
								<Dashboard />
							</ProtectedRoute>
						}
					/>
				</Routes>
			</main>
		</>
	)
}

export default App
