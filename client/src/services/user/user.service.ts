import { axiosClassic } from '@/api/axios.instance'

export const UserService = {
	async getEngineers() {
		try {
			const response = await axiosClassic.get('/user/engineers', {})
			return response.data
		} catch (e: any) {
			throw new Error(e.response?.data?.message || 'users failed')
		}
	}
}
