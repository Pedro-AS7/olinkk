import { useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { validateCustomUrl, validateUrl } from '../../utils/validation'
import { nanoid } from 'nanoid'

interface ShortenerFormProps {
	onShorten: (longUrl: string, CustomUrl: string) => void
}

export default function ShortenerForm({ onShorten }: ShortenerFormProps) {
	const [longUrl, setLongUrl] = useState('')
	const [customUrl, setCustomUrl] = useState('')
	const [isUrlValid, setIsUrlValid] = useState(true)
	const [customUrlValidation, setCustomUrlValidation] = useState({ isValid: true, error: '' })
	const [uniqueId] = useState(nanoid(6))
    const [isLoading, setIsloading] = useState(false)

	async function handleSubmit() {
        setIsloading(true)
		const url = longUrl.includes('http://') || longUrl.includes('https://') ? longUrl : 'https://' + longUrl
		const isUrlValid = validateUrl(url)
		const customValidation = await validateCustomUrl(customUrl)
		const shortCode = customUrl ? customUrl : uniqueId

		setIsUrlValid(isUrlValid)
		setCustomUrlValidation(customValidation)

		if (isUrlValid && customValidation.isValid) {
			onShorten(url, shortCode)
		} else {
			if (!isUrlValid) setLongUrl('')
			if (customValidation.isValid === false) setCustomUrl('')
		}
	}

	return (
		<section className="w-full lg:w-[60%] max-w-screen justify-center flex flex-col items-center">
			<h1 className="text-5xl md:text-[5.2rem] font-bold text-slate-800 mb-4 tracking-tighter">
				Create <span className="text-purple-400 ">short</span> links.
			</h1>
			<p className="max-w-xl text-lg text-slate-500 mb-12">
				A simple and powerful tool for shortening URLs. Perfect for content creators to share their work with
				style.
			</p>

			<div className="w-full bg-white p-6 rounded-2xl shadow-lg border border-slate-200/50">
				<div className="relative flex items-center mb-4">
					<input
						type="url"
						value={longUrl}
						onChange={(e) => {
							setLongUrl(e.target.value)
							setIsUrlValid(true)
						}}
						placeholder={isUrlValid ? 'Enter your link' : 'Invalid link'}
						required
						className={`w-full h-16 pl-6 pr-40 text-sm lg:text-lg border border-slate-300 rounded-2xl focus:ring-2 focus:ring-purple-400 focus:border-purple-500 transition-all ${
							isUrlValid ? '' : 'text-red-500'
						}`}
					/>
					<button
						onClick={handleSubmit}
						className="w-fit absolute right-2 py-3 px-2 lg:px-6 flex items-center gap-2 bg-purple-500 text-white font-semibold rounded-2xl shadow-md hover:bg-purple-600 active:scale-96 transition-all duration-100 "
					>
						{isLoading ? 
							'Shortening...'
						: 
							<div className='flex items-center justify-center gap-2'>
								Shorten <ArrowRight size={22} strokeWidth={3} />
							</div>
						}
					</button>
				</div>

				<div className="flex flex-col lg:flex-row items-center gap-4">
					<div className="w-full p-2 flex bg-purple-50 rounded-xl items-center gap-1">
						<h1 className="text-slate-500 w-fit font-medium">olinkk.com/</h1>
						<input
							type="text"
							value={customUrl}
							onChange={(e) => {
								setCustomUrl(e.target.value)
								setCustomUrlValidation({ isValid: true, error: '' })
							}}
							placeholder={customUrlValidation.isValid ? 'custom/link' : customUrlValidation.error}
							className={` w-full  ml-1 sm:text-sm lg:text-[1.03rem] rounded-md focus:outline-none focus:ring-2 focus:ring-purple-200 ${
								customUrlValidation.isValid ? 'text-slate-700' : 'text-red-500'
							}`}
						/>
					</div>

					<div className="w-[100%] p-2 flex gap-2 bg-purple-50 rounded-xl px-2">
						<span className="text-slate-500 w-fit px-1 font-medium">Link preview:</span>
						<span className="max-w-[60%] truncate text-purple-500 trucate overflow-clip  px-1 font-medium">
							olinkk.com/{customUrl ? customUrl : uniqueId}
						</span>
					</div>
				</div>
			</div>
		</section>
	)
}
