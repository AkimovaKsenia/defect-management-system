import { ITask, IUser } from '@/shared/type/types'

export interface IUserState {
	id: number
	email?: string
	firstName?: string
	lastName?: string
	role: 'engineer' | 'manager' | 'admin'
	assignedTasks?: ITask[]
}

export interface IInitialstate {
	isLoading: boolean
	user: IUserState | null
	users?: IUser[] | null
}

export interface ITokens {
	accessToken: string
	refreshToken: string
}
export interface IAuthResponse extends ITokens {
	user: IUser
}

export interface IEmailPassword {
	email: string
	password: string
}
