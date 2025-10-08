import { createSlice } from '@reduxjs/toolkit'
import { getLocalStorage } from '@/utils/getLocalStorage'
import { IInitialstate } from './tasks.interface'
import { createTask, getAllTasks, getByMonth } from './tasks.actions'

const initialState: IInitialstate = {
	isLoading: false,
	tasks: null
}

export const taskSlice = createSlice({
	name: 'task',
	initialState,
	reducers: {},

	extraReducers: builder => {
		builder
			.addCase(getByMonth.pending, state => {
				state.isLoading = true
			})
			.addCase(getByMonth.fulfilled, (state, { payload }) => {
				state.isLoading = false
				// state.tasks = payload
			})
			.addCase(getAllTasks.pending, state => {
				state.isLoading = true
			})
			.addCase(getAllTasks.fulfilled, (state, { payload }) => {
				state.isLoading = false
				state.tasks = payload
			})
			.addCase(createTask.pending, state => {
				state.isLoading = true
			})
			.addCase(createTask.fulfilled, (state, { payload }) => {
				state.isLoading = false
				if (state.tasks) {
					state.tasks = [payload, ...state.tasks]
				} else {
					state.tasks = [payload]
				}
			})
			.addCase(createTask.rejected, (state, { payload }) => {
				// ← добавьте
				state.isLoading = false
			})
	}
})

export const { reducer } = taskSlice
