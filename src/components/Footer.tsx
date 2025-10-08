import { Github, Linkedin } from 'lucide-react'

export default function Footer() {
	return (
		<footer className="bg-white border-t border-slate-200" aria-labelledby="footer-heading">
			<h2 id="footer-heading" className="sr-only">
				Footer
			</h2>
			<div className="mx-auto max-w-7xl px-6 py-16 sm:py-24 lg:px-8">
				<div className="xl:grid xl:grid-cols-3 xl:gap-8">
					<div className="space-y-8">
						<a href="/" className="text-3xl font-bold text-purple-500">
							<img src="/olinkk.png" alt="olinkk" width={150} />
						</a>
						<p className="text-sm leading-6 text-slate-600">
							Simplifying your links, amplifying your reach.
						</p>
						<div className="flex space-x-6">
							<a href="https://github.com/Pedro-AS7" className="text-slate-400 hover:text-slate-500">
								<span className="sr-only">GitHub</span>
								<Github className="h-6 w-6" aria-hidden="true" />
							</a>
							<a href="#" className="text-slate-400 hover:text-slate-500">
								<span className="sr-only">LinkedIn</span>
								<Linkedin className="h-6 w-6" aria-hidden="true" />
							</a>
						</div>
					</div>

					<div className="mt-16 grid grid-cols-2 gap-8 xl:col-span-2 xl:mt-0">
						<div className="md:grid md:grid-cols-2 md:gap-8">
						</div>
						<div className="md:grid md:grid-cols-2 md:gap-8">
						</div>
					</div>
				</div>

				<div className="mt-16 border-t border-slate-900/10 pt-8 sm:mt-20 lg:mt-24 flex flex-col sm:flex-row justify-between items-center gap-4">
					<p className="text-xs leading-5 text-slate-500">
						Icons by{' '}
						<a
							href="https://lucide.dev"
							target="_blank"
							rel="noopener noreferrer"
							className="underline hover:text-purple-500 transition-colors"
						>
							Lucide
						</a>
						.
					</p>
				</div>
			</div>
		</footer>
	)
}
