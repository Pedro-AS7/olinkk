import { Link2 } from "lucide-react";
import { useState } from "react";
import { validateCustomUrl, validateUrl } from "../../utils/validation";
import { nanoid } from "nanoid";

interface DashboardShortenerInputProps {
	username: string;
	onShorten: (longUrl: string, CustomUrl: string) => void;
	isLoading: boolean;
}

export default function DashboardShortenerInput({
	username,
	onShorten,
	isLoading,
}: DashboardShortenerInputProps) {
	const [longUrl, setLongUrl] = useState("");
	const [customUrl, setCustomUrl] = useState("");
	const [isUrlValid, setIsUrlValid] = useState(true);
	const [customUrlValidation, setCustomUrlValidation] = useState({
		isValid: true,
		error: "",
	});
	const [uniqueId] = useState(nanoid(3));
	const [shortLinkType, setShortLinkType] = useState<
		"branded" | "custom" | "random"
	>("branded");

	async function handleSubmit() {
		console.log("start!");
		const url =
			longUrl.includes("http://") || longUrl.includes("https://")
				? longUrl
				: "https://" + longUrl;
		const isUrlValid = validateUrl(url);
		const customValidation = await validateCustomUrl(customUrl);
		const shortCode =
			shortLinkType === "branded"
				? uniqueId + "/" + username
				: shortLinkType === "custom"
				? customUrl
				: uniqueId;

		console.log(isUrlValid, customUrlValidation);

		setIsUrlValid(isUrlValid);
		setCustomUrlValidation(customValidation);
		console.log("finish!");
		if (isUrlValid && customValidation.isValid) {
			onShorten(url, shortCode);
		} else {
			if (!isUrlValid) setLongUrl("");
			if (customValidation.isValid === false) setCustomUrl("");
		}
	}

	return (
		<div>
			<h3 className="flex items-center gap-3 text-2xl font-bold text-slate-800 mb-6">
				<Link2 color="#ad46ff" />
				Shorten a New Link
			</h3>
			<div className="flex flex-col md: gap-5">
				<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
					<div>
						<label
							htmlFor="longUrl"
							className="block text-sm font-medium text-slate-600 mb-2"
						>
							Your long URL
						</label>
						<input
							type="text"
							id="longUrl"
							value={longUrl}
							onChange={(e) => {
								setLongUrl(e.target.value);
								setIsUrlValid(true);
							}}
							placeholder={
								isUrlValid
									? "Enter your link here"
									: "Invalid link"
							}
							className={`w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-purple-300 focus:border-purple-500 transition-all ${
								isUrlValid ? "" : "text-red-600"
							}`}
						/>
					</div>
					<div className="w-[100%] flex flex-col justify-end items-center">
						<label
							htmlFor="shortenLink"
							className="w-full block text-sm font-medium text-slate-600 mb-2"
						>
							Short link type
						</label>
						<div
							id="shortenLink"
							className="w-full flex flex-col lg:flex-row items-center"
						>
							{shortLinkType === "custom" ? (
								<div className="flex w-full">
									<span
										className={`rounded-l-lg inline-flex items-center px-3 py-3 text-slate-500 bg-slate-100 border border-r-0 border-slate-300 `}
									>
										{"olinkk.com/"}
									</span>
									<input
										type="text"
										id="customSlug"
										value={customUrl}
										onChange={(e) => {
											setCustomUrl(e.target.value);
											setCustomUrlValidation({
												isValid: true,
												error: "",
											});
										}}
										placeholder={
											customUrlValidation.isValid
												? "my-project"
												: customUrlValidation.error
										}
										className={`w-full px-4 py-3 border text-sm border-slate-300 rounded-r-lg focus:ring-2 focus:ring-purple-300 focus:border-purple-500 transition ${
											customUrlValidation.isValid
												? ""
												: "text-red-600"
										}`}
									/>
								</div>
							) : (
								<span
									className={`w-full rounded-lg inline-flex items-center px-3 py-3 text-slate-500 bg-slate-100 border border-r-0 border-slate-300 `}
								>
									{shortLinkType === "branded"
										? "olinkk.com/random-code/your-username"
										: "olinkk.com/random-code"}
								</span>
							)}
							<select
								id="linkType"
								value={shortLinkType}
								onChange={(e) =>
									setShortLinkType(
										e.target.value as
											| "branded"
											| "custom"
											| "random"
									)
								}
								className="w-full lg:w-[30%] px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-purple-300 focus:border-purple-500 transition"
							>
								<option value="branded">
									Branded (your username)
								</option>
								<option value="custom">Custom</option>
								<option value="random">Random</option>
							</select>
						</div>
					</div>
				</div>
				<div className="flex w-[100%] items-center justify-end pt-2">
					<button
						type="submit"
						onClick={handleSubmit}
						className="w-full lg:w-[20%] px-10 py-4 bg-purple-600 text-white font-semibold rounded-3xl shadow-md hover:bg-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-400 focus:ring-opacity-75 transition-all"
					>
						{isLoading ? "Loading..." : "Shorten link"}
					</button>
				</div>
			</div>
		</div>
	);
}
