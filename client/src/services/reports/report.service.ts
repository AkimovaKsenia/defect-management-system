import { axiosClassic, axiosInstance } from '@/api/axios.instance'
import { IReportDto } from '@/shared/type/types'
import { toastr } from 'react-redux-toastr'

export const ReportService = {
	async getByTaskId(id: number) {
		try {
			const response = await axiosClassic.get(`/report/task/${id}`)
			return response.data
		} catch (e: any) {
			throw new Error(e.response?.data?.message || 'report by taskid failed')
		}
	},
	async getAllReports(searchTerm?: string) {
		try {
			const response = await axiosClassic.get('/report/all', {
				params: {
					search: searchTerm
				}
			})
			return response.data
		} catch (e: any) {
			throw new Error(e.response?.data?.message || 'all reports failed')
		}
	},
	async create(dto: IReportDto) {
		try {
			console.log('Отправляемые данные:', dto)
			const response = await axiosInstance.post('/report/create', dto)
			console.log(response.data)
			return response.data
		} catch (e: any) {
			toastr.error(`${e}`, `${e}`)
			throw new Error(e.response?.data?.message || 'task create failed')
		}
	},
	async getById(id: number) {
		try {
			const response = await axiosClassic.get(`/report/byId/${id}`)
			return response.data
		} catch (e: any) {
			throw new Error(e.response?.data?.message || 'report by taskid failed')
		}
	}
}
