import { Copy, CheckCircle2, ArrowLeft } from 'lucide-react'
import { useState } from 'react'

interface ShortUrlResultProps {
	shortUrl: string
	onShortenAnother: () => void
	toggleWidth: boolean
}

export default function ShortUrlResult({ shortUrl, onShortenAnother, toggleWidth }: ShortUrlResultProps) {
	const [isCopied, setIsCopied] = useState(false)

	const handleCopy = () => {
		if (navigator.clipboard && window.isSecureContext) {
			navigator.clipboard.writeText(shortUrl)
		} else {
			const textArea = document.createElement('textarea')
			textArea.value = shortUrl
			textArea.style.position = 'fixed'
			textArea.style.opacity = '0'
			document.body.appendChild(textArea)
			textArea.focus()
			textArea.select()
			document.execCommand('copy')
			document.body.removeChild(textArea)
		}
		setIsCopied(true)
	}

	return (
		<section
			className={`${
				toggleWidth ? 'w-full' : 'w-full lg:w-[50%]'
			} bg-white p-4 sm:p-8 rounded-2xl shadow-lg border border-slate-200/50 text-left`}
		>
			<div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
				<div className="flex items-start sm:items-center gap-3">
					<div className="w-12 h-12 flex items-center justify-center bg-purple-100 rounded-full">
						<CheckCircle2 size={28} className="text-purple-600" />
					</div>
					<div>
						<h1 className="text-xl sm:text-2xl font-bold text-slate-800">Your link has been created!</h1>
						<p className="text-sm sm:text-base text-slate-500">Copy and share it with your audience.</p>
					</div>
				</div>

				<div className={`w-full sm:w-fit ${isCopied ? 'flex' : 'hidden'} justify-center items-center`}>
					<h1 className="flex gap-2 justify-center items-center text-white text-sm sm:text-lg font-bold rounded-xl px-4 sm:px-8 py-2 sm:py-3 border-2 border-green-400 bg-green-300">
						<CheckCircle2 size={20} strokeWidth={3} className="text-white" />
						Link copied
					</h1>
				</div>
			</div>

			<div className="grid grid-cols-[1fr_auto] items-start sm:items-center gap-2 bg-slate-50 border border-slate-200 p-3 sm:p-4 rounded-xl mb-8">
				<a
					href={`https://${shortUrl}`}
					target="_blank"
					rel="noopener noreferrer"
					className=" truncate  text-purple-600 font-semibold hover:underline text-base sm:text-lg"
				>
					{shortUrl}
				</a>

				<div className="ml-auto flex items-center gap-1">
					<button
						onClick={handleCopy}
						className="p-2 text-slate-500 hover:bg-slate-200 rounded-lg transition-colors"
						title="Copiar"
					>
						<Copy size={20} />
					</button>
				</div>
			</div>

			<div className="flex flex-col sm:flex-row items-center justify-end gap-4">
				<button
					onClick={onShortenAnother}
					className="font-semibold text-slate-600 hover:text-purple-600 transition-colors flex items-center gap-2 text-sm sm:text-base"
				>
					<ArrowLeft size={16} /> Shorten another link
				</button>
			</div>
		</section>
	)
}
