'use client'
import FormBanner from '@/components/ui/formBanner/FormBanner'
import styles from './CreateDefect.module.scss'
import { useForm } from 'react-hook-form'
import { IDefectDto } from '@/shared/type/types'
import { useDispatch, useSelector } from 'react-redux'
import { AppDispatch, RootState } from '@/store/store'
import Input from '@/components/ui/input/Input'
import Button from '@/components/ui/button/Button'
import FileUploader from '@/components/file-uploader/FileUploader'
import { useState } from 'react'
import { createDefect } from '@/store/defects/defects.actions'
import Select from '@/components/ui/select/Select'

const CreateDefect = () => {
	const dispatch = useDispatch<AppDispatch>()
	const [selectedFile, setSelectedFile] = useState<File | null>(null)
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
		dispatch(createDefect({ defectData: data, selectedFile })).unwrap()

		reset()
		setSelectedFile(null)
	}

	return (
		<div className={styles.wrapper}>
			<FormBanner title="Создание дефекта">
				<form onSubmit={handleSubmit(onSubmit)} className={styles.form}>
					<div className={styles.formGroup}></div>
					<Input
						{...register('title', { required: 'Введите название' })}
						placeholder="Название"
					/>
					{errors?.title && (
						<p className="text-sm text-red-600 -mt-3 mb-1">
							{errors.title.message}
						</p>
					)}

					<div className={styles.formGroup}>
						<Select {...register('status', { required: 'Выберите статус' })}>
							<option value="">Выберите статус</option>
							<option value="Без задачи">Без задачи</option>
							<option value="Взят в работу">Взят в работу</option>
							<option value="Определен в задачу">Определен в задачу</option>
						</Select>
						{errors?.status && (
							<p className="text-sm text-red-600 -mt-3 mb-1">
								{errors.status.message}
							</p>
						)}
					</div>
					<div className={styles.formGroup}>
						<Select
							{...register('priority', { required: 'Выберите срочность' })}
						>
							<option value="">Выберите приоритет</option>
							<option value="Низкий" className="">
								Низкий
							</option>
							<option value="Средний">Средний</option>
							<option value="Высокий">Высокий</option>
							<option value="Критический">Критический</option>
						</Select>
						{errors?.priority && (
							<p className="text-sm text-red-600 -mt-3 mb-1">
								{errors.priority.message}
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
					<div className={styles.formGroup}>
						<FileUploader onFilesUploaded={handleFileUpload} />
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

export default CreateDefect
