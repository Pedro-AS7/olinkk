import React, { useState, useRef, useEffect } from 'react'
import { CircleUser } from 'lucide-react'

interface ProfileMenuProps {
	onLogout: () => void
	onDelete: () => void
}

const ProfileMenu: React.FC<ProfileMenuProps> = ({ onLogout, onDelete }) => {
	const [open, setOpen] = useState(false)
	const menuRef = useRef<HTMLDivElement>(null)

	useEffect(() => {
		const handleClickOutside = (event: MouseEvent) => {
			if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
				setOpen(false)
			}
		}
		document.addEventListener('mousedown', handleClickOutside)
		return () => document.removeEventListener('mousedown', handleClickOutside)
	}, [])

	return (
		<div ref={menuRef} className="relative  flex justify-end items-center w-[30%] lg:w-[20%]">
			<button
				onClick={() => setOpen(!open)}
				className="flex gap-1 font-semibold text-slate-600 hover:text-purple-600 transition-colors cursor-pointer"
			>
				<div className="flex items-center gap-1">
					<CircleUser size={20} /> Profile
				</div>
			</button>

			{open && (
				<div className="absolute right-0 mt-10 w-40 bg-white shadow-lg rounded-xl border border-slate-200/60 overflow-hidden z-50">
					<button
						onClick={() => {
							setOpen(false)
							onLogout()
						}}
						className="w-full px-4 py-2 text-left text-slate-700 hover:bg-slate-100"
					>
						Logout
					</button>
					<button
						onClick={() => {
							setOpen(false)
							onDelete()
						}}
						className="w-full px-4 py-2 text-left text-red-600 hover:bg-red-100"
					>
						Delete Account
					</button>
				</div>
			)}
		</div>
	)
}

export default ProfileMenu
