import { createSlice } from '@reduxjs/toolkit'
import { getLocalStorage } from '@/utils/getLocalStorage'
import { IInitialstate } from './defects.interface'
import { getAllDefects, getNotTask } from './defects.actions'

const initialState: IInitialstate = {
	isLoading: false,
	defects: null
}

export const defectSlice = createSlice({
	name: 'defect',
	initialState,
	reducers: {},

	extraReducers: builder => {
		builder
			.addCase(getAllDefects.pending, state => {
				state.isLoading = true
			})
			.addCase(getAllDefects.fulfilled, (state, { payload }) => {
				state.isLoading = false
				state.defects = payload
			})
			.addCase(getNotTask.pending, state => {
				state.isLoading = true
			})
	}
})

export const { reducer } = defectSlice
