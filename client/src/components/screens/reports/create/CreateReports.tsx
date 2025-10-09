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
				<form
					onSubmit={handleSubmit(onSubmit)}
					className="flex flex-col w-full mx-auto text-center py-10 px-10 rounded-md"
				>
					<Input {...register('title')} placeholder="Название" />
					{errors?.title && <p>{errors.title.message}</p>}

					<select
						{...register('taskId', { required: 'Выберите задачу' })}
						className="border p-2 rounded mb-4 text-gray-200 "
					>
						<option value="">Выберите задачу</option>
						{tasks?.map(task => {
							return (
								<option value={task.id} key={task.id} className="">
									{task.title}
								</option>
							)
						})}
					</select>

					{errors?.taskId && <p>{errors.taskId.message}</p>}

					<Input {...register('description')} placeholder="Описание" />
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
