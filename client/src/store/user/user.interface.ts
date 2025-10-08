import { IUser } from '@/shared/type/types'

export interface IUserState {
	id: number
	email: string
	role: 'engineer' | 'manager' | 'admin'
}

export interface IInitialstate {
	isLoading: boolean
	user: IUserState | null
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
