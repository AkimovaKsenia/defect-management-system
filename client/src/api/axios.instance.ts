import { removeUser } from '@/services/auth/auth.helper'
import { AuthService } from '@/services/auth/auth.service'
import axios from 'axios'
import Cookies from 'js-cookie'
const APP_URL = 'http://localhost:5000'
export const axiosClassic = axios.create({
	baseURL: APP_URL,
	headers: {
		'Content-Type': 'application/json'
	}
})

export const axiosInstance = axios.create({
	baseURL: APP_URL,
	headers: {
		'Content-Type': 'application/json'
	}
})

axiosInstance.interceptors.request.use(
	config => {
		const accessToken = Cookies.get('accessToken')
		if (config.headers) {
			config.headers.Authorization = `Bearer ${accessToken}`
		}
		return config
	},
	error => {
		return Promise.reject(error)
	}
)

axiosInstance.interceptors.response.use(
	response => {
		return response
	},
	async error => {
		const originalReq = error.config
		originalReq._isRetry = true
		if (error.config && !error.config._isRetry) {
			try {
				await AuthService.getNewTokens()
				return axiosInstance.request(originalReq)
			} catch (e) {
				removeUser()
			}
		}
		return Promise.reject(error)
	}
)
