import { axiosClassic } from '@/api/axios.instance'

export const UserService = {
	async getEngineers() {
		try {
			const response = await axiosClassic.get('/user/engineers', {})
			return response.data
		} catch (e: any) {
			throw new Error(e.response?.data?.message || 'users failed')
		}
	},
	async getAllUsers(searchTerm?: string) {
		try {
			const response = await axiosClassic.get('/user/all', {
				params: {
					search: searchTerm
				}
			})
			return response.data
		} catch (e: any) {
			throw new Error(e.response?.data?.message || ' all users failed')
		}
	},

	async deleteUser(id: number) {
		try {
			const response = await axiosClassic.delete(`/user/delete/${id}`)
			return response.data
		} catch (e: any) {
			throw new Error(e.response?.data?.message || ' delete users failed')
		}
	}
}
