import { axiosClassic } from '@/api/axios.instance'
import { IAuthResponse } from '@/store/user/user.interface'
import { toastr } from 'react-redux-toastr'
import { removeUser, saveToStor } from './auth.helper'
import Cookies from 'js-cookie'

export const AuthService = {
	async register(email: string, password: string) {
		try {
			const response = await axiosClassic.post<IAuthResponse>(
				'/auth/register',
				{
					email,
					password
				}
			)
			if (response.data.accessToken) {
				saveToStor(response.data)
			}
			return response
		} catch (e: any) {
			const errorMessage = e.response?.data?.message || 'Ошибка регистрации'
			toastr.error('Ошибка', errorMessage)
			throw new Error(errorMessage)
		}
	},
	async login(email: string, password: string) {
		try {
			const response = await axiosClassic.post('/auth/login', {
				email,
				password
			})
			if (response.data.accessToken) {
				saveToStor(response.data)
			}
			return response
		} catch (e: any) {
			const errorMessage = e.response?.data?.message || 'Ошибка при авторизации'
			toastr.error('Ошибка', errorMessage)
			throw new Error(errorMessage)
		}
	},
	async logout() {
		removeUser()
	},
	async getNewTokens() {
		try {
			const refreshToken = Cookies.get('refreshToken')
			const response = await axiosClassic.post<IAuthResponse>(
				'/auth/login/access-token',
				{
					refreshToken
				}
			)
			if (response.data.accessToken) {
				saveToStor(response.data)
			}
			return response.data
		} catch (e: any) {
			const errorMessage = e.response?.data?.message || 'Ошибка при авторизации'
			toastr.error('Ошибка', errorMessage)
			throw new Error(errorMessage)
		}
	}
}
