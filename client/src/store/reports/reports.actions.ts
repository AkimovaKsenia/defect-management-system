import { createAsyncThunk } from '@reduxjs/toolkit'
import { AuthService } from '@/services/auth/auth.service'
import { toastr } from 'react-redux-toastr'
import { TaskService } from '@/services/tasks/task.service'
import {
	IDefect,
	IDefectDto,
	IReport,
	IReportDto,
	ITask
} from '@/shared/type/types'
import { DefectService } from '@/services/defects/defect.service'
import { ReportService } from '@/services/reports/report.service'

export const getByTaskId = createAsyncThunk<IReport, number>(
	'getByTaskId',
	async (id, thunkApi) => {
		try {
			const data = await ReportService.getByTaskId(id)
			return data
		} catch (e: any) {
			return thunkApi.rejectWithValue(
				e.response?.data || 'Something went wrong'
			)
		}
	}
)

export const getAllReports = createAsyncThunk<IReport[], string | undefined>(
	'getAllReports',
	async (searchTerm, thunkApi) => {
		try {
			const data = await ReportService.getAllReports(searchTerm)
			return data
		} catch (e: any) {
			return thunkApi.rejectWithValue(
				e.response?.data || 'Something went wrong'
			)
		}
	}
)

export const CreateReport = createAsyncThunk<IReport, IReportDto>(
	'CreateReport',
	async (dto, thunkApi) => {
		try {
			const data = await ReportService.create(dto)
			if (typeof window !== 'undefined') {
				window.location.href = '/report'
			}
			return data
		} catch (e: any) {
			return thunkApi.rejectWithValue(
				e.response?.data || 'Something went wrong'
			)
		}
	}
)

export const getById = createAsyncThunk<IReport, number>(
	'getById',
	async (id, thunkApi) => {
		try {
			const data = await ReportService.getById(id)
			return data
		} catch (e: any) {
			return thunkApi.rejectWithValue(
				e.response?.data || 'Something went wrong'
			)
		}
	}
)
