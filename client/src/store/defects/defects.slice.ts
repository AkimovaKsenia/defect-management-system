import { createSlice } from '@reduxjs/toolkit'
import { getLocalStorage } from '@/utils/getLocalStorage'
import { IInitialstate } from './defects.interface'
import {
	createDefect,
	getAllDefects,
	getById,
	getNotTask,
	updateDefect
} from './defects.actions'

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
			.addCase(createDefect.pending, state => {
				state.isLoading = true
			})
			.addCase(createDefect.fulfilled, (state, { payload }) => {
				state.isLoading = false
				if (state.defects) {
					state.defects = [payload, ...state.defects]
				} else {
					state.defects = [payload]
				}
			})
			.addCase(createDefect.rejected, (state, { payload }) => {
				state.isLoading = false
			})
			.addCase(updateDefect.pending, state => {
				state.isLoading = true
			})
			.addCase(updateDefect.fulfilled, (state, { payload }) => {
				state.isLoading = false
				if (state.defects) {
					state.defects = state.defects.map(defect =>
						defect.id == payload.id ? payload : defect
					)
				}
			})
			.addCase(getById.pending, state => {
				state.isLoading = true
			})
	}
})

export const { reducer } = defectSlice
