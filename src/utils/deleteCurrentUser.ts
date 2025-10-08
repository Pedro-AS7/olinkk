import {
	getAuth,
	deleteUser,
	reauthenticateWithCredential,
	reauthenticateWithPopup,
	EmailAuthProvider,
	GoogleAuthProvider,
	type User,
} from 'firebase/auth'

export async function deleteCurrentUser(email?: string, password?: string) {
	const auth = getAuth()
	const user = auth.currentUser

	if (!user) {
		throw new Error('Nenhum usuário logado.')
	}

	try {
		await deleteUser(user)
		console.log('Conta excluída com sucesso!')
	} catch (error: any) {
		if (error.code === 'auth/requires-recent-login') {
			console.warn('Reautenticação necessária...')

			try {
				await reauthenticateUser(user, email, password)
				await deleteUser(user)
				console.log('Conta excluída após reautenticação!')
			} catch (reauthError) {
				console.error('Erro na reautenticação:', reauthError)
				throw reauthError
			}
		} else {
			console.error('Erro ao excluir usuário:', error)
			throw error
		}
	}
}

async function reauthenticateUser(user: User, email?: string, password?: string) {
	const providerId = user.providerData[0]?.providerId

	if (providerId === 'password') {
		if (!email || !password) {
			throw new Error('Email e senha necessários para reautenticação.')
		}

		const credential = EmailAuthProvider.credential(email, password)
		return reauthenticateWithCredential(user, credential)
	}

	if (providerId === 'google.com') {
		const provider = new GoogleAuthProvider()
		return reauthenticateWithPopup(user, provider)
	}

	throw new Error(`Reautenticação para provedor ${providerId} ainda não implementada.`)
}
