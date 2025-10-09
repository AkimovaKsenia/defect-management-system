import { axiosClassic, axiosInstance } from '@/api/axios.instance'
import { ITaskDto } from '@/shared/type/types'
import { toastr } from 'react-redux-toastr'

export const TaskService = {
	async getByMonth() {
		try {
			const response = await axiosClassic.get('/task/byLastMonth')
			return response.data
		} catch (e: any) {
			throw new Error(e.response?.data?.message || 'task by las month failed')
		}
	},
	async getAll(searchTerm?: string) {
		try {
			const response = await axiosClassic.get('/task/all', {
				params: {
					search: searchTerm
				}
			})
			return response.data
		} catch (e: any) {
			throw new Error(e.response?.data?.message || 'all task failed')
		}
	},
	async create(dto: ITaskDto) {
		try {
			console.log('Отправляемые данные:', dto)
			const response = await axiosInstance.post('/task/create', dto)
			console.log(response.data)
			return response.data
		} catch (e: any) {
			toastr.error(`${e}`, `${e}`)
			throw new Error(e.response?.data?.message || 'task create failed')
		}
	},
	async update(id: number, dto: ITaskDto) {
		try {
			const response = await axiosInstance.put(`/task/update/${id}`, dto)
			return response.data
		} catch (e: any) {
			toastr.error(`${e}`, `${e}`)
			throw new Error(e.response?.data?.message || 'task update failed')
		}
	},
	async getById(taskId: number) {
		try {
			const response = await axiosClassic.get(`/task/byId/${taskId}`)
			return response.data
		} catch (e: any) {
			toastr.error(`${e}`, `${e}`)
			throw new Error(e.response?.data?.message || 'task by id failed')
		}
	},
	async getNotReportTasks() {
		try {
			const response = await axiosClassic.get('/task/not-report')

			return response.data
		} catch (e: any) {
			throw new Error(e.response?.data?.message || 'task by las month failed')
		}
	}
}
