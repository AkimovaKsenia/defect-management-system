import { createAsyncThunk } from '@reduxjs/toolkit'
import { IAuthResponse, IEmailPassword } from './user.interface'
import { AuthService } from '@/services/auth/auth.service'
import { toastr } from 'react-redux-toastr'
import { IUser } from '@/shared/type/types'
import { UserService } from '@/services/user/user.service'

/*register*/
export const register = createAsyncThunk<IAuthResponse, IEmailPassword>(
	'auth/register',
	async ({ email, password }, thunkApi) => {
		try {
			const data = await AuthService.register(email, password)
			toastr.success('Reg', 'success')
			if (typeof window !== 'undefined') {
				window.location.href = '/'
			}
			return data.data
		} catch (e: any) {
			return thunkApi.rejectWithValue(
				e.response?.data || 'Something went wrong'
			)
		}
	}
)

/*login*/
export const login = createAsyncThunk<IAuthResponse, IEmailPassword>(
	'auth/login',
	async ({ email, password }, thunkApi) => {
		try {
			const data = await AuthService.login(email, password)
			toastr.success('Login', 'success')
			if (typeof window !== 'undefined') {
				window.location.href = '/'
			}
			return data.data
		} catch (e: any) {
			return thunkApi.rejectWithValue(
				e.response?.data || 'Something went wrong'
			)
		}
	}
)

export const logout = createAsyncThunk('auth/logout', async () => {
	await AuthService.logout()
	toastr.success('Logout', 'success')
})

export const getEngineers = createAsyncThunk<IUser[]>(
	'getEngineers',
	async (_, thunkApi) => {
		try {
			const data = await UserService.getEngineers()

			return data
		} catch (e: any) {
			return thunkApi.rejectWithValue(
				e.response?.data || 'Something went wrong'
			)
		}
	}
)

export const getAllUsers = createAsyncThunk<IUser[], string | undefined>(
	'getAllUsers',
	async (searchTerm, thunkApi) => {
		try {
			const data = await UserService.getAllUsers(searchTerm)
			return data
		} catch (e: any) {
			return thunkApi.rejectWithValue(
				e.response?.data || 'Something went wrong'
			)
		}
	}
)

export const deleteUser = createAsyncThunk<string, number>(
	'deleteUser',
	async (id, thunkApi) => {
		try {
			const data = await UserService.deleteUser(id)
			return data
		} catch (e: any) {
			return thunkApi.rejectWithValue(
				e.response?.data || 'Something went wrong'
			)
		}
	}
)

export const getNewTokensAction = createAsyncThunk<IAuthResponse, void>(
	'getNewTokensAction',
	async (_, thunkApi) => {
		try {
			const data = await AuthService.getNewTokens()
			return data
		} catch (e: any) {
			return thunkApi.rejectWithValue(
				e.response?.data || 'Something went wrong'
			)
		}
	}
)
