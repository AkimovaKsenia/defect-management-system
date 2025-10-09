'use client'
import FormBanner from '@/components/ui/formBanner/FormBanner'
import styles from './UpdateTask.module.scss'
import { useForm } from 'react-hook-form'
import { IDefect, ITask, ITaskDto, IUser } from '@/shared/type/types'
import { useDispatch, useSelector } from 'react-redux'
import { AppDispatch, RootState } from '@/store/store'
import Input from '@/components/ui/input/Input'
import Button from '@/components/ui/button/Button'
import { createTask, getById, updateTask } from '@/store/tasks/tasks.actions'
import { useEffect, useState } from 'react'
import { getNotTask } from '@/store/defects/defects.actions'
import { getEngineers } from '@/store/user/user.actions'
import { useParams } from 'next/navigation'

const UpdateTask = () => {
	const params = useParams()
	const taskId = Number(params.id)

	const [task, setTask] = useState<ITask>()
	const [defects, setdefects] = useState<IDefect[]>()
	const [eng, setEng] = useState<IUser[]>()
	const dispatch = useDispatch<AppDispatch>()

	useEffect(() => {
		const fetchDefects = async () => {
			try {
				const res = await dispatch(getNotTask()).unwrap()

				setdefects(res)
			} catch (err) {
				console.error(err)
			}
		}
		fetchDefects()
	}, [dispatch])

	useEffect(() => {
		const fetchTask = async () => {
			try {
				const res = await dispatch(getById(taskId)).unwrap()

				setTask(res)
				console.log(res)
				if (res) {
					setValue('title', res.title)
					setValue('status', res.status)
					setValue('priority', res.priority)
					setValue('description', res.description || '')

					// Для select полей устанавливаем значения
					if (res.defect?.id) {
						setValue('defectId', res.defect.id)
					}

					if (res.engineer?.id) {
						setValue('engineerId', res.engineer.id)
					}
				}
			} catch (err) {
				console.error(err)
			}
		}
		fetchTask()
	}, [dispatch])

	useEffect(() => {
		const fetchEng = async () => {
			try {
				const res = await dispatch(getEngineers()).unwrap()

				setEng(res)
			} catch (err) {
				console.error(err)
			}
		}
		fetchEng()
	}, [dispatch])

	const {
		register,
		handleSubmit,
		formState: { errors },
		setValue,
		watch
	} = useForm<ITaskDto>({ mode: 'onChange' })
	const formValues = watch()
	console.log('Все значения формы:', formValues)

	// Или отслеживаем конкретные поля
	const defectValue = watch('defectId')
	const statusValue = watch('status')
	console.log('Title:', defectValue, 'Status:', statusValue)
	const onSubmit = (data: ITaskDto) => {
		console.log(data)
		data.defectId = Number(data.defectId)
		data.engineerId = Number(data.engineerId)

		console.log(data)
		dispatch(updateTask({ id: taskId, dto: data }))
	}
	console.log(task)
	return (
		<div className={styles.wrapper}>
			<FormBanner title="Редактирование задачи">
				<form
					onSubmit={handleSubmit(onSubmit)}
					className="flex flex-col w-full mx-auto text-center py-10 px-10 rounded-md"
				>
					<Input {...register('title')} placeholder="Название" />
					{errors?.title && <p>{errors.title.message}</p>}

					<select
						{...register('status', { required: 'Выберите статус' })}
						className="border p-2 rounded mb-4"
					>
						<option value="">Выберите статус</option>
						<option value="Активная">Активная</option>
						<option value="Завершена">Завершена</option>
					</select>
					{errors.status && (
						<p className="text-red-500">{errors.status.message}</p>
					)}

					<select
						{...register('priority', { required: 'Выберите приоритет' })}
						className="border p-2 rounded mb-4 text-gray-200 "
					>
						<option value="">Выберите приоритет</option>
						<option value="Низкий" className="">
							Низкий
						</option>
						<option value="Средний">Средний</option>
						<option value="Высокий">Высокий</option>
						<option value="Критический">Критический</option>
					</select>
					{errors.priority && (
						<p className="text-red-500">{errors.priority.message}</p>
					)}

					<select
						{...register('defectId', { required: 'Выберите дефект' })}
						className="border p-2 rounded mb-4 text-gray-200 "
					>
						<option value="">Выберите дефект</option>
						{defects?.map(defect => {
							return (
								<option value={defect.id} key={defect.id} className="">
									{defect.title}
								</option>
							)
						})}
					</select>

					{errors?.defectId && <p>{errors.defectId.message}</p>}

					<select
						{...register('engineerId', { required: 'Инженер' })}
						className="border p-2 rounded mb-4 text-gray-200 "
					>
						<option value="">Выберите исполнителя</option>
						{eng?.map(eng => {
							return (
								<option value={eng.id} key={eng.id} className="">
									{eng.firstName} {eng.lastName}
								</option>
							)
						})}
					</select>
					{errors?.engineerId && <p>{errors.engineerId.message}</p>}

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

export default UpdateTask
