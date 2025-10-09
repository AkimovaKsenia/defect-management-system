import { createSlice } from '@reduxjs/toolkit'
import { IInitialstate } from './reports.interface'
import { getByTaskId } from './reports.actions'

const initialState: IInitialstate = {
	isLoading: false,
	reports: null
}

export const reportSlice = createSlice({
	name: 'report',
	initialState,
	reducers: {},

	extraReducers: builder => {
		builder.addCase(getByTaskId.pending, state => {
			state.isLoading = true
		})
	}
})

export const { reducer } = reportSlice
