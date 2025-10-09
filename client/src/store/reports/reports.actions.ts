import { createAsyncThunk } from '@reduxjs/toolkit'
import { AuthService } from '@/services/auth/auth.service'
import { toastr } from 'react-redux-toastr'
import { TaskService } from '@/services/tasks/task.service'
import { IDefect, IDefectDto, IReport, ITask } from '@/shared/type/types'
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
