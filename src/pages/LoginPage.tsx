import LoginContainer from '../components/login_components/LoginContainer'

interface LoginPageProps {
	action: boolean
}

export default function Login({ action }: LoginPageProps) {
	return (
		<div className="flex justify-center items-center mt-[80px] bg-gradient-to-b from-via-purple-200 to-purple-200">
			<nav className="fixed top-0 left-0 w-full h-20 bg-white/80 backdrop-blur-md border-b border-slate-200 z-50">
				<div className="mx-auto max-w-[90%] flex h-full items-center justify-between">
					<div className="grid grid-cols-[auto_1fr] justify-center items-center">
						<a href="/">
							<img src="/olinkk.png" alt="" width={130} />
						</a>
					</div>

					{/* <a href="/help" className="sm:block font-semibold text-slate-600">
						<span className="flex items-center gap-1">
							<Info size={16} strokeWidth={3} color="gray" /> <h1 className="text-lg">Help</h1>
						</span>
					</a> */}
				</div>
			</nav>
			<LoginContainer action={action} />
		</div>
	)
}
