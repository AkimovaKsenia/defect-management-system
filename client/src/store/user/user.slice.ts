import { createSlice } from '@reduxjs/toolkit'
import { IInitialstate } from './user.interface'
import { getLocalStorage } from '@/utils/getLocalStorage'
import { getEngineers, login, logout, register } from './user.actions'

const initialState: IInitialstate = {
	isLoading: false,
	user: getLocalStorage()
}
export const userSlice = createSlice({
	name: 'user',
	initialState,
	reducers: {},
	extraReducers: builder => {
		builder
			.addCase(register.pending, state => {
				state.isLoading = true
			})
			.addCase(register.fulfilled, (state, { payload }) => {
				state.isLoading = false
				state.user = payload.user
			})
			.addCase(register.rejected, state => {
				state.isLoading = false
				state.user = null
			})
			.addCase(login.pending, state => {
				state.isLoading = true
			})
			.addCase(login.fulfilled, (state, { payload }) => {
				state.isLoading = false
				state.user = payload.user
			})
			.addCase(login.rejected, state => {
				state.isLoading = false
				state.user = null
			})
			.addCase(logout.fulfilled, state => {
				state.user = null
			})
			.addCase(getEngineers.pending, state => {
				state.isLoading = true
			})
	}
})

export const { reducer } = userSlice
