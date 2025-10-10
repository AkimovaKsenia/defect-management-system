'use client'
'use client'
import FormBanner from '@/components/ui/formBanner/FormBanner'
import styles from './CreateReports.module.scss'
import { useForm } from 'react-hook-form'
import {
	IDefect,
	IReportDto,
	ITask,
	ITaskDto,
	IUser
} from '@/shared/type/types'
import { useDispatch, useSelector } from 'react-redux'
import { AppDispatch, RootState } from '@/store/store'
import Input from '@/components/ui/input/Input'
import Button from '@/components/ui/button/Button'
import { useEffect, useState } from 'react'
import { CreateReport } from '@/store/reports/reports.actions'
import { getNotReportTasks } from '@/store/tasks/tasks.actions'
import Select from '@/components/ui/select/Select'

const CreateReports = () => {
	const [tasks, setTasks] = useState<ITask[]>()
	const dispatch = useDispatch<AppDispatch>()

	useEffect(() => {
		const fetchDefects = async () => {
			try {
				const res = await dispatch(getNotReportTasks()).unwrap()

				setTasks(res)
			} catch (err) {
				console.error(err)
			}
		}
		fetchDefects()
	}, [dispatch])

	const {
		register,
		handleSubmit,
		formState: { errors }
	} = useForm<IReportDto>({ mode: 'onChange' })

	const onSubmit = (data: IReportDto) => {
		dispatch(CreateReport(data))
	}
	return (
		<div className={styles.wrapper}>
			<FormBanner title="Создание отчета">
				<form onSubmit={handleSubmit(onSubmit)} className={styles.form}>
					<div className={styles.formGroup}>
						<Input
							{...register('title', { required: 'Введите название' })}
							placeholder="Название"
						/>
						{errors?.title && (
							<p className="text-sm text-red-600 -mt-3 mb-1">
								{errors.title.message}
							</p>
						)}
					</div>

					<div className={styles.formGroup}>
						<Select {...register('taskId', { required: 'Выберите задачу' })}>
							<option value="">Выберите задачу</option>
							{tasks?.map(task => {
								return (
									<option value={task.id} key={task.id} className="">
										{task.title}
									</option>
								)
							})}
						</Select>

						{errors?.taskId && (
							<p className="text-sm text-red-600 -mt-3 mb-1">
								{errors.taskId.message}
							</p>
						)}
					</div>

					<div className={styles.formGroup}>
						<Input
							{...register('description', { required: 'Заполните описание' })}
							placeholder="Описание"
						/>
						{errors?.description && (
							<p className="text-sm text-red-600 -mt-3 mb-1">
								{errors.description.message}
							</p>
						)}
					</div>
					<div className={styles.buttons}>
						<Button type="submit" onClick={() => {}}>
							Отправить
						</Button>
					</div>
				</form>
			</FormBanner>
		</div>
	)
}

export default CreateReports
