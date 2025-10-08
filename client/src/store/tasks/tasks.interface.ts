import { ITask, IUser } from '@/shared/type/types'

export interface IInitialstate {
	isLoading: boolean
	tasks: ITask[] | null
}
