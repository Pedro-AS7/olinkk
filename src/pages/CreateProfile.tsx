import CreateProfileContainer from '../components/create_profile_components/CreateProfileContainer'

export default function CreateProfile() {
	return (
		<div>
			<nav className="fixed top-0 left-0 w-full h-20 bg-white/80 backdrop-blur-md border-b border-slate-200 z-50">
				<div className="mx-auto max-w-[90%] flex h-full items-center justify-between">
					<div className="grid grid-cols-[auto_1fr] justify-center items-center">
						<a href="/">
							<img src="/olinkk.png" alt="" width={130} />
						</a>
					</div>
				</div>
			</nav>
			<CreateProfileContainer />
		</div>
	)
}
