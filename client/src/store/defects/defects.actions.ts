import { createAsyncThunk } from '@reduxjs/toolkit'
import { AuthService } from '@/services/auth/auth.service'
import { toastr } from 'react-redux-toastr'
import { TaskService } from '@/services/tasks/task.service'
import { IDefect, IDefectDto, ITask } from '@/shared/type/types'
import { DefectService } from '@/services/defects/defect.service'

// export const getByMonth = createAsyncThunk(
// 	'getByMonth',
// 	async (_, thunkApi) => {
// 		try {
// 			const data = await TaskService.getByMonth()
// 			return data
// 		} catch (e: any) {
// 			return thunkApi.rejectWithValue(
// 				e.response?.data || 'Something went wrong'
// 			)
// 		}
// 	}
// )

export const getAllDefects = createAsyncThunk<IDefect[], string | undefined>(
	'getAll',
	async (searchTerm, thunkApi) => {
		try {
			const data = await DefectService.getAll(searchTerm)
			return data
		} catch (e: any) {
			return thunkApi.rejectWithValue(
				e.response?.data || 'Something went wrong'
			)
		}
	}
)

export const getNotTask = createAsyncThunk<IDefect[]>(
	'getNotTask',
	async (_, thunkApi) => {
		try {
			const data = await DefectService.getNotTask()
			return data
		} catch (e: any) {
			return thunkApi.rejectWithValue(
				e.response?.data || 'Something went wrong'
			)
		}
	}
)

export const createDefect = createAsyncThunk<
	IDefect,
	{ defectData: IDefectDto; selectedFile: File | null }
>('createDefect', async ({ defectData, selectedFile }, thunkApi) => {
	try {
		const data = await DefectService.createDefect(defectData, selectedFile)
		if (typeof window !== 'undefined') {
			window.location.href = '/defect'
		}
		return data
	} catch (e: any) {
		return thunkApi.rejectWithValue(e.response?.data || 'Something went wrong')
	}
})

export const updateDefect = createAsyncThunk<
	IDefect,
	{ defectId: number; defectData: IDefectDto; selectedFile: File | null }
>('updateDefect', async ({ defectId, defectData, selectedFile }, thunkApi) => {
	try {
		const data = await DefectService.updateDefect(
			defectId,
			defectData,
			selectedFile
		)
		if (typeof window !== 'undefined') {
			window.location.href = '/defect'
		}
		return data
	} catch (e: any) {
		return thunkApi.rejectWithValue(e.response?.data || 'Something went wrong')
	}
})

export const getById = createAsyncThunk<IDefect, number>(
	'getById',
	async (id, thunkApi) => {
		try {
			const data = await DefectService.getById(id)
			return data
		} catch (e: any) {
			return thunkApi.rejectWithValue(
				e.response?.data || 'Something went wrong'
			)
		}
	}
)
