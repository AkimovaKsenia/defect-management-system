import { ITask, ITaskDto, IUser } from '@/shared/type/types'

export interface IInitialstate {
	isLoading: boolean
	tasks: ITask[] | null
}

export interface ISubmitType {
	dto: ITaskDto
	id: number
}
