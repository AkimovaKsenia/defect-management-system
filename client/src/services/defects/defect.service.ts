import { axiosClassic } from '@/api/axios.instance'

export const DefectService = {
	async getAll(searchTerm?: string) {
		try {
			const response = await axiosClassic.get('/defect/all', {
				params: {
					search: searchTerm
				}
			})
			return response.data
		} catch (e: any) {
			throw new Error(e.response?.data?.message || 'all defects failed')
		}
	},
	async getNotTask() {
		try {
			const response = await axiosClassic.get('/defect/getNotTask')
			return response.data
		} catch (e: any) {
			throw new Error(e.response?.data?.message || 'all defects failed')
		}
	}
}
