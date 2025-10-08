'use client'
import FormBanner from '@/components/ui/formBanner/FormBanner'
import styles from './CreateTask.module.scss'
import { useForm } from 'react-hook-form'
import { IDefect, ITaskDto, IUser } from '@/shared/type/types'
import { useDispatch, useSelector } from 'react-redux'
import { AppDispatch, RootState } from '@/store/store'
import Input from '@/components/ui/input/Input'
import Button from '@/components/ui/button/Button'
import { createTask } from '@/store/tasks/tasks.actions'
import { useEffect, useState } from 'react'
import { getNotTask } from '@/store/defects/defects.actions'
import { getEngineers } from '@/store/user/user.actions'

const CreateTask = () => {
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
		formState: { errors }
	} = useForm<ITaskDto>({ mode: 'onChange' })
	const onSubmit = (data: ITaskDto) => {
		console.log(data)
		data.defectId = Number(data.defectId)
		data.engineerId = Number(data.engineerId)

		console.log(data)
		dispatch(createTask(data))
	}
	return (
		<div className={styles.wrapper}>
			<FormBanner title="Создание задачи">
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
									{eng.email}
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

export default CreateTask
