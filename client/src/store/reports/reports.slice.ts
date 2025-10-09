import { createSlice } from '@reduxjs/toolkit'
import { IInitialstate } from './reports.interface'
import {
	CreateReport,
	getAllReports,
	getById,
	getByTaskId
} from './reports.actions'

const initialState: IInitialstate = {
	isLoading: false,
	reports: null
}

export const reportSlice = createSlice({
	name: 'report',
	initialState,
	reducers: {},

	extraReducers: builder => {
		builder
			.addCase(getByTaskId.pending, state => {
				state.isLoading = true
			})
			.addCase(getAllReports.pending, state => {
				state.isLoading = true
			})
			.addCase(getAllReports.fulfilled, (state, { payload }) => {
				state.isLoading = false
				state.reports = payload
			})
			.addCase(CreateReport.pending, state => {
				state.isLoading = true
			})
			.addCase(CreateReport.fulfilled, (state, { payload }) => {
				state.isLoading = false
				if (state.reports) {
					state.reports = [payload, ...state.reports]
				} else {
					state.reports = [payload]
				}
			})
			.addCase(getById.pending, state => {
				state.isLoading = true
			})
	}
})

export const { reducer } = reportSlice
