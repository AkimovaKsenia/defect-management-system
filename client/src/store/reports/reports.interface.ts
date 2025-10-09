import { IDefect, IReport } from '@/shared/type/types'

export interface IInitialstate {
	isLoading: boolean
	reports: IReport[] | null
}
