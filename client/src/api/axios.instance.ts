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
