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
import { TaskStatus } from '@/shared/enums/enums'
import Select from '@/components/ui/select/Select'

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

	console.log(eng)
	const {
		register,
		handleSubmit,
		setValue,
		formState: { errors }
	} = useForm<ITaskDto>({ mode: 'onChange' })

	setValue('status', TaskStatus.ACTIVE)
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
						<Select {...register('status', { required: 'Выберите статус' })}>
							<option value="">Выберите статус</option>
							<option value="Активная">Активная</option>
							{/* <option value="Завершена">Завершена</option> */}
						</Select>
						{errors.status && (
							<p className="text-sm text-red-600 -mt-3 mb-1">
								{errors.status.message}
							</p>
						)}
					</div>

					<div className={styles.formGroup}>
						<Select
							{...register('priority', { required: 'Выберите приоритет' })}
						>
							<option value="">Выберите приоритет</option>
							<option value="Низкий" className="">
								Низкий
							</option>
							<option value="Средний">Средний</option>
							<option value="Высокий">Высокий</option>
							<option value="Критический">Критический</option>
						</Select>
						{errors.priority && (
							<p className="text-sm text-red-600 -mt-3 mb-1">
								{errors.priority.message}
							</p>
						)}
					</div>

					<div className={styles.formGroup}>
						<Select {...register('defectId', { required: 'Выберите дефект' })}>
							{defects && defects.length > 0 ? (
								<>
									<option value="">Выберите дефект</option>
									{defects.map(defect => {
										return (
											<option value={defect.id} key={defect.id} className="">
												{defect.title}
											</option>
										)
									})}
								</>
							) : (
								<option value="">Все дефекты распределены по задачам</option>
							)}
						</Select>

						{errors?.defectId && (
							<p className="text-sm text-red-600 -mt-3 mb-1">
								{errors.defectId.message}
							</p>
						)}
					</div>
					<div className={styles.formGroup}>
						<Select
							{...register('engineerId', { required: 'Выберите исполнителя' })}
						>
							<option value="" className="text-gray-400">
								Выберите исполнителя
							</option>
							{eng?.map(eng => {
								return (
									<option value={eng.id} key={eng.id} className="">
										{eng.firstName} {eng.lastName}
									</option>
								)
							})}
						</Select>
						{errors?.engineerId && (
							<p className="text-sm text-red-600 -mt-3 mb-1">
								{errors.engineerId.message}
							</p>
						)}
					</div>
					<div className={styles.formGroup}>
						<Input
							{...register('description', { required: 'Введите описание' })}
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

export default CreateTask
