import { axiosClassic, axiosInstance } from '@/api/axios.instance'

export const ReportService = {
	async getByTaskId(id: number) {
		try {
			const response = await axiosClassic.get(`/report/task/${id}`)
			return response.data
		} catch (e: any) {
			throw new Error(e.response?.data?.message || 'report by taskid failed')
		}
	}
}
