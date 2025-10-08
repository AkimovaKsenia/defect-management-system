import { createAsyncThunk } from '@reduxjs/toolkit'
import { AuthService } from '@/services/auth/auth.service'
import { toastr } from 'react-redux-toastr'
import { TaskService } from '@/services/tasks/task.service'
import { ITask, ITaskDto } from '@/shared/type/types'

export const getByMonth = createAsyncThunk(
	'getByMonth',
	async (_, thunkApi) => {
		try {
			const data = await TaskService.getByMonth()
			return data
		} catch (e: any) {
			return thunkApi.rejectWithValue(
				e.response?.data || 'Something went wrong'
			)
		}
	}
)

export const getAllTasks = createAsyncThunk<ITask[], string | undefined>(
	'getAll',
	async (searchTerm, thunkApi) => {
		try {
			const data = await TaskService.getAll(searchTerm)
			return data
		} catch (e: any) {
			return thunkApi.rejectWithValue(
				e.response?.data || 'Something went wrong'
			)
		}
	}
)

export const createTask = createAsyncThunk<ITask, ITaskDto>(
	'create task',
	async (dto, thunkApi) => {
		try {
			const data = await TaskService.create(dto)
			if (typeof window !== 'undefined') {
				window.location.href = '/task'
			}
			return data
		} catch (e: any) {
			const errorMessage = e.message || 'Something went wrong'
			return thunkApi.rejectWithValue(errorMessage)
		}
	}
)
