import { IDefect } from '@/shared/type/types'

export interface IInitialstate {
	isLoading: boolean
	defects: IDefect[] | null
}
