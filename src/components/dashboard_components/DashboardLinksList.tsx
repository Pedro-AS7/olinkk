import { Copy, Trash2 } from "lucide-react";
import type { UserUrl } from "../../repository/FirestoreRepository";
import { firestoreService } from "../../services";
import { useState } from "react";

interface DashboardLinksListProps {
	linksData: UserUrl[] | null;
	setLinksData: React.Dispatch<React.SetStateAction<UserUrl[] | null>>;
}

export default function DashboardLinksList({
	linksData,
	setLinksData,
}: DashboardLinksListProps) {
	const [linkToDelete, setLinkToDelete] = useState<string | null>(null);
	async function handleDelete(isDeleted: boolean) {
		if (isDeleted && linkToDelete) {
			console.log("deleteeeee");
			setLinksData((prev) =>
				prev ? prev?.filter((link) => link.id !== linkToDelete) : null
			);
			await firestoreService.deleteUrlById(linkToDelete);
			setLinkToDelete(null);
		} else {
			console.log("nooooo deleteeeee");
			setLinkToDelete(null);
		}
	}
	function handleCopy(shortUrl: string) {
		if (navigator.clipboard && window.isSecureContext) {
			navigator.clipboard.writeText(shortUrl);
		} else {
			const textArea = document.createElement("textarea");
			textArea.value = shortUrl;
			textArea.style.position = "fixed";
			textArea.style.opacity = "0";
			document.body.appendChild(textArea);
			textArea.focus();
			textArea.select();
			document.execCommand("copy");
			document.body.removeChild(textArea);
		}
	}
	return (
		<section className="w-full bg-white overflow-y-auto h-screen p-5 lg:p-8 rounded-2xl shadow-sm border border-slate-200">
			<h3 className="text-2xl font-bold text-slate-800 mb-6">My Links</h3>

			{linkToDelete ? (
				<div className="w-screen h-screen flex justify-center items-center bg-gray-500/20  shadow-md rounded-3xl fixed top-0 left-0 ">
					<div className="w-[90%] lg:w-[30%] h-[20%] lg:h-[30%] gap-10 flex flex-col p-10 justify-center items-center shadow-xl rounded-3xl bg-white ">
						<h1 className="font-bold text-lg text-gray-500 text-center">
							Are you sure you want to delete this link?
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
			) : null}

			<div className="hidden lg:block">
				<table className="w-full text-left">
					<thead>
						<tr className="border-b border-slate-200 bg-slate-50">
							<th className="p-4 text-sm font-semibold text-slate-500">
								My Link
							</th>
							<th className="p-4 text-sm font-semibold text-slate-500">
								Original URL
							</th>
							<th className="p-4 text-sm font-semibold text-slate-500">
								Clicks
							</th>
							<th className="p-4 text-sm font-semibold text-slate-500">
								Created
							</th>
							<th className="p-4 text-sm font-semibold text-slate-500 text-center">
								Actions
							</th>
						</tr>
					</thead>
					<tbody>
						{linksData?.map((link) => (
							<tr
								key={link.id}
								className="border-b border-slate-200 hover:bg-slate-50"
							>
								<td className="p-4 font-medium text-purple-600">
									<a
										target="blank"
										href={
											"https://olinkk.com/" +
											link.shortUrl
										}
									>
										{"olinkk.com/" + link.shortUrl}
									</a>
								</td>
								<td className="p-4 text-slate-500 truncate max-w-xs">
									{link.originalUrl}
								</td>
								<td className="p-4 text-slate-600 font-medium">
									{link.clicks}
								</td>
								<td className="p-4 text-slate-500">
									{link.createdAt}
								</td>
								<td className="p-4">
									<div className="flex justify-center items-center gap-2">
										<button
											onClick={() =>
												handleCopy(
													"olinkk.com/" +
														link.shortUrl
												)
											}
											className="p-2 text-slate-500 rounded-md lg:active:scale-90  lg:active:bg-slate-50 lg:hover:bg-gray-200 transition-all duration-100"
										>
											<Copy size={16} />
										</button>
										<button
											onClick={() => {
												setLinkToDelete(link.id);
											}}
											className="p-2 text-red-500 hover:bg-red-100 rounded-md"
										>
											<Trash2 size={16} />
										</button>
									</div>
								</td>
							</tr>
						))}
					</tbody>
				</table>
			</div>

			<div className="max-w-full grid gap-4 lg:hidden">
				{linksData?.map((link) => (
					<div
						key={link.id}
						className="max-w-full border-1 border-gray-300 rounded-2xl p-6 shadow-md bg-white"
					>
						<div className="grid grid-cols-[1fr_auto_auto] justify-between items-center mb-2">
							<span className=" truncate font-medium  text-purple-600">
								<a
									href={
										"https://olinkk.com/" +
										link.shortUrl
									}
								>
									{"olinkk.com/" + link.shortUrl}
								</a>
							</span>
							<div className="flex gap-2">
								<button
									onClick={() =>
										handleCopy(
											"olinkk.com/" +
												link.shortUrl
										)
									}
									className="p-2 text-slate-500 rounded-md lg:active:scale-90  lg:active:bg-slate-50 lg:hover:bg-gray-200 transition-all duration-100"
								>
									<Copy size={16} />
								</button>
								<button
									onClick={() => {
										setLinkToDelete(link.id);
									}}
									className="p-2 text-red-500 hover:bg-red-100 rounded-md"
								>
									<Trash2 size={16} />
								</button>
							</div>
						</div>
						<p className="text-sm text-slate-500 truncate">
							{link.originalUrl}
						</p>
						<div className="flex justify-between text-xs text-slate-600 mt-2">
							<span>{link.clicks} clicks</span>
							<span>{link.createdAt}</span>
						</div>
					</div>
				))}
			</div>
		</section>
	);
}
