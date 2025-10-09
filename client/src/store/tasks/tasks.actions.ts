import { createAsyncThunk } from '@reduxjs/toolkit'
import { AuthService } from '@/services/auth/auth.service'
import { toastr } from 'react-redux-toastr'
import { TaskService } from '@/services/tasks/task.service'
import { ITask, ITaskDto } from '@/shared/type/types'
import { ISubmitType } from './tasks.interface'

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

export const updateTask = createAsyncThunk<ITask, ISubmitType>(
	'update task',
	async (submitData, thunkApi) => {
		try {
			const data = await TaskService.update(submitData.id, submitData.dto)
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

export const getById = createAsyncThunk<ITask, number>(
	'getById',
	async (id, thunkApi) => {
		try {
			const data = await TaskService.getById(id)
			return data
		} catch (e: any) {
			const errorMessage = e.message || 'Something went wrong'
			return thunkApi.rejectWithValue(errorMessage)
		}
	}
)

export const getNotReportTasks = createAsyncThunk(
	'getNotReportTasks',
	async (_, thunkApi) => {
		try {
			const data = await TaskService.getNotReportTasks()
			console.log('Задачи:', data)
			return data
		} catch (e: any) {
			return thunkApi.rejectWithValue(
				e.response?.data || 'Something went wrong'
			)
		}
	}
)
