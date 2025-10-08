import { deleteUser } from 'firebase/auth'
import DashboardContainer from '../components/dashboard_components/DashboardContainer'
import { useAuth } from '../context/useAuth'
import { useState } from 'react'
import HandleDeleteAccount from '../components/HandleDeleteAccount'
import ProfileMenu from '../components/ProfileMenu'
import { firestoreService } from '../services'

export default function Dashboard() {
	const { user, logout } = useAuth()
	const [isDeleteUser, setIsDeleteUser] = useState(false)
	const [reauthenticationRequired, setReauthenticationRequired] = useState(false)

	async function handleDelete(action: boolean) {
		if (action && user) {
			try {
				await deleteUser(user)
				await firestoreService.deleteUserData(user.uid)
			} catch (error: any) {
				if (error.code === 'auth/requires-recent-login') {
					console.warn('Reautenticação necessária...')
					setReauthenticationRequired(true)
					setIsDeleteUser(false)
				}
			}
		} else {
			setIsDeleteUser(false)
		}
	}
	return (
		<div>
			{isDeleteUser ? (
				<div className="w-screen h-screen flex justify-center items-center bg-gray-500/20  shadow-md rounded-3xl fixed top-0 left-0 ">
					<div className="w-[90%] lg:w-[30%] h-[20%] lg:h-[30%] gap-10 flex flex-col p-10 justify-center items-center shadow-xl rounded-3xl bg-white ">
						<h1 className="font-bold text-lg text-gray-500 text-center">
							Are you sure you want to delete your account?
						</h1>
						<div className=" w-full flex justify-between gap-2">
							<button
								onClick={() => handleDelete(false)}
								className="w-[50%] py-2 rounded-lg text-white font-bold bg-gray-400"
							>
								No
							</button>
							<button
								onClick={() => handleDelete(true)}
								className="w-[50%] py-2 rounded-lg text-white font-bold bg-red-500"
							>
								Yes
							</button>
						</div>
					</div>
				</div>
			) : reauthenticationRequired ? (
				<HandleDeleteAccount />
			) : null}

			<nav className="fixed top-0 left-0 w-full h-20 bg-white/80 backdrop-blur-md border-b border-slate-200 z-50">
				<div className="mx-auto max-w-[90%] flex h-full items-center justify-between">
					<div className="grid grid-cols-[auto_1fr] justify-center items-center">
						<a href="/">
							<img src="/olinkk.png" alt="" width={130} />
						</a>
					</div>
					<ProfileMenu onDelete={() => setIsDeleteUser(true)} onLogout={logout} />
				</div>
			</nav>
			<DashboardContainer />
		</div>
	)
}
