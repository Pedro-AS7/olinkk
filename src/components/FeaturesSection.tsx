import { Zap, Sparkles, FolderKanban, Link2 } from 'lucide-react'

const features = [
	{
		icon: Zap,
		title: 'Lightning-Fast Shortening',
		description: 'Create short, memorable links in seconds. Just paste your long URL and let our magic happen.',
	},
	{
		icon: Sparkles,
		title: 'Custom & Branded Links',
		description: 'Strengthen your brand with custom slugs. Turn generic links into powerful calls to action.',
	},
	{
		icon: FolderKanban,
		title: 'Full Link Management',
		description: 'Organize, edit, and delete all your shortened links in one simple and intuitive dashboard.',
	},
	{
		icon: Link2,
		title: 'Reliable Redirects',
		description: 'Our robust infrastructure ensures your links work quickly and securely, every time.',
	},
]

export default function FeaturesSection() {
	return (
		<section className="max-w-full bg-white py-24 lg:py-18">
			<div className="mx-auto max-w-7xl px-6 lg:px-8">
				<div className="mx-auto max-w-2xl lg:text-center">
					<h2 className="text-base font-semibold leading-7 text-purple-600">Everything you need</h2>
					<p className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
						A complete platform for your links
					</p>
					<p className="mt-6 text-lg leading-8 text-slate-600">
						olinkk is the ideal tool for content creators looking to optimize, manage, and analyze their
						online presence.
					</p>
				</div>

				<div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
					<dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-4">
						{features.map((feature) => (
							<div
								key={feature.title}
								className="flex flex-col p-6 rounded-2xl hover:bg-slate-50 transition-colors"
							>
								<dt className="flex items-center gap-x-3 text-base font-semibold leading-7 text-slate-900">
									<div className="h-12 w-12 flex items-center justify-center rounded-lg bg-purple-100">
										<feature.icon className="h-6 w-6 text-purple-600" aria-hidden="true" />
									</div>
									{feature.title}
								</dt>
								<dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-slate-600">
									<p className="flex-auto">{feature.description}</p>
								</dd>
							</div>
						))}
					</dl>
				</div>

				<div className="mt-24 rounded-2xl bg-gradient-to-r from-purple-500 to-purple-600 p-8 text-center shadow-lg">
					<h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
						Ready to optimize your links?
					</h2>
					<p className="mx-auto mt-4 max-w-xl text-lg text-purple-100">
						Create your free account and get access to all of our powerful tools.
					</p>
					<div className="mt-8">
						<a
							href="/signup"
							className="inline-block rounded-lg bg-white px-8 py-3 text-base font-semibold text-purple-600 shadow-md transition-transform duration-200 hover:scale-105"
						>
							Get started now
						</a>
					</div>
				</div>
			</div>
		</section>
	)
}
