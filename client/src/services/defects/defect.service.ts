import { axiosClassic, axiosInstance } from '@/api/axios.instance'
import { IDefect, IDefectDto } from '@/shared/type/types'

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
	},
	async createDefect(data: IDefectDto, selectedFile: File | null) {
		try {
			const formData = new FormData()

			formData.append('title', data.title)
			formData.append('status', data.status)
			formData.append('priority', data.priority)
			if (data.description) {
				formData.append('description', data.description)
			}

			if (selectedFile) {
				formData.append('file', selectedFile)
			}

			const response = await axiosInstance.post('/defect/create', formData, {
				headers: { 'Content-Type': 'multipart/form-data' }
			})
			return response.data
		} catch (e: any) {
			throw new Error(e.response?.data?.message || 'create defect failed')
		}
	},
	async updateDefect(
		defectId: number,
		data: IDefectDto,
		selectedFile: File | null
	) {
		try {
			const formData = new FormData()

			formData.append('title', data.title)
			formData.append('status', data.status)
			formData.append('priority', data.priority)
			if (data.description) {
				formData.append('description', data.description)
			}

			if (selectedFile) {
				formData.append('file', selectedFile)
			}

			const response = await axiosInstance.put(
				`/defect/update/${defectId}`,
				formData,
				{
					headers: { 'Content-Type': 'multipart/form-data' }
				}
			)
			return response.data
		} catch (e: any) {
			throw new Error(e.response?.data?.message || 'update defect failed')
		}
	},
	async getById(id: number) {
		try {
			const response = await axiosClassic.get(`/defect/byId/${id}`)
			return response.data
		} catch (e: any) {
			throw new Error(e.response?.data?.message || 'defect by id failed')
		}
	}
}
