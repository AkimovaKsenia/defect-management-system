import { IAuthResponse, ITokens } from '@/store/user/user.interface'
import Cookies from 'js-cookie'

export const saveToCookie = (tokens: ITokens) => {
	Cookies.set('accessToken', tokens.accessToken)
	Cookies.set('refreshToken', tokens.refreshToken)
}

export const saveToStor = (res: IAuthResponse) => {
	if (typeof window === 'undefined') return null
	if (typeof localStorage !== undefined) {
		saveToCookie({
			accessToken: res.accessToken,
			refreshToken: res.refreshToken
		})
		const user = JSON.stringify(res.user)
		localStorage.setItem('user', user)
	}
}

export const removeUser = () => {
	if (typeof window === 'undefined') return null
	if (typeof localStorage !== undefined) {
		localStorage.removeItem('user')
		Cookies.remove('accessToken')
		Cookies.remove('refreshToken')
	}
}

export const getRefreshToken = () => {
	if (typeof window === 'undefined') return null

	Cookies.get('refreshToken')
}
