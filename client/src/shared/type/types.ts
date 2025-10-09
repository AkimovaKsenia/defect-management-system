import { DefectStatus, Priority, TaskStatus } from '../enums/enums'

export interface IUser {
	id: number

	email: string

	password: string

	role: 'engineer' | 'manager' | 'admin'

	firstName: string

	lastName: string

	createdAt: Date

	updatedAt: Date

	defects: IDefect[]

	tasks: ITask[]

	assignedTasks: ITask[]

	reports: Report[]
}

export interface IUserDto {
	email: string
	password: string
	role: 'engineer' | 'manager' | 'admin'
	firstName: string
	lastName: string
}

export interface ITask {
	id: number

	title: string

	description?: string

	status: TaskStatus

	priority: Priority

	completedAt?: Date

	createdAt: Date

	endAt: Date

	user: IUser

	engineer: IUser

	defect: IDefect

	report: Report
}

export interface ITaskDto {
	title: string
	description?: string
	status: TaskStatus
	priority: Priority
	defectId: number
	engineerId: number
}

export interface IDefect {
	id: number

	title: string

	description: string

	status: DefectStatus

	priority: Priority

	filePath: string

	createdAt: Date

	updatedAt: Date

	user: IUser

	task: ITask
}

export interface IDefectDto {
	title: string
	description?: string
	status: DefectStatus
	priority: Priority
	filePath?: string
}
export interface IReport {
	id: number

	title: string

	description?: string

	filePath?: string

	createdAt: Date

	user: IUser

	task: ITask
}

export interface IReportDto {
	title: string
	description?: string
	taskId: number
}
