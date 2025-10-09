'use client'
import FormBanner from '@/components/ui/formBanner/FormBanner'
import styles from '../../tasks/create/CreateTask.module.scss'
import { useForm } from 'react-hook-form'
import { IDefect, IDefectDto } from '@/shared/type/types'
import { useDispatch, useSelector } from 'react-redux'
import { AppDispatch, RootState } from '@/store/store'
import Input from '@/components/ui/input/Input'
import Button from '@/components/ui/button/Button'
import FileUploader from '@/components/file-uploader/FileUploader'
import { useEffect, useState } from 'react'
import { useParams } from 'next/navigation'
import { getById, updateDefect } from '@/store/defects/defects.actions'

const UpdateDefect = () => {
	const params = useParams()
	const defectId = Number(params.id)
	const dispatch = useDispatch<AppDispatch>()
	const [defect, setDefect] = useState<IDefect | null>(null)
	const [selectedFile, setSelectedFile] = useState<File | null>(null)

	useEffect(() => {
		const getDef = async () => {
			try {
				const res = await dispatch(getById(defectId)).unwrap()
				setValue('title', res.title)
				setValue('description', res.description)
				setValue('priority', res.priority)
				setValue('status', res.status)
			} catch (e) {
				console.log('дефект не найден ')
			}
		}
		getDef()
	}, [dispatch])

	const handleFileUpload = (files: File[]) => {
		if (files.length > 0) {
			setSelectedFile(files[0])
		} else {
			setSelectedFile(null)
		}
	}

	const {
		register,
		handleSubmit,
		formState: { errors },
		setValue,
		reset
	} = useForm<IDefectDto>({ mode: 'onChange' })
	const onSubmit = (data: IDefectDto) => {
		dispatch(
			updateDefect({ defectId, defectData: data, selectedFile })
		).unwrap()

		reset()
		setSelectedFile(null)
	}

	return (
		<div className={styles.wrapper}>
			<FormBanner title="Создание дефекта">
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
						<option value="Без задачи">Без задачи</option>
						<option value="Взят в работу">Взят в работу</option>
						<option value="Определен в задачу">Определен в задачу</option>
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

					<Input {...register('description')} placeholder="Описание" />
					<FileUploader onFilesUploaded={handleFileUpload} />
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

export default UpdateDefect
