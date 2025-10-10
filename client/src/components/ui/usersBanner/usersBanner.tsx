'use client'
import { IUser } from '@/shared/type/types'
import styles from './UsersBanner.module.scss'
import cn from 'classnames'
import { useDispatch } from 'react-redux'
import { AppDispatch } from '@/store/store'
import { deleteUser } from '@/store/user/user.actions'
import { useEffect, useState } from 'react'
import { toastr } from 'react-redux-toastr'

interface UsersBanerProps {
	mt?: string
	users: IUser[]
	title: string
}

const UsersBanner = ({ mt, users, title }: UsersBanerProps) => {
	const dispatch = useDispatch<AppDispatch>()
	const [localUsers, setLocalUsers] = useState<IUser[]>(users)

	useEffect(() => {
		setLocalUsers(users)
	}, [users])

	const handleDelete = async (id: number, name: string, lastName: string) => {
		try {
			const confirmed = confirm(
				`Вы точно хотите удалить пользователя ${name} ${lastName}`
			)
			if (confirmed) {
				await dispatch(deleteUser(id))
				setLocalUsers(prev => prev.filter(user => user.id !== id))
				toastr.success('успешно!', `удален пользователь ${name} ${lastName}`)
			} else {
				console.log('Отмена удаления')
			}
		} catch (error) {
			console.error('Ошибка при удалении пользователя:', error)
		}
	}
	return (
		<div className={cn(styles.banner, `mt-[${mt}]`)} style={{ marginTop: mt }}>
			<div className={styles.title}>{title}</div>
			<div className={styles.content}>
				<ul className={styles.list}>
					{localUsers?.map(user => {
						return (
							<li key={user.id} className={styles.item}>
								<div className={styles.taskTitle}>{user.firstName}</div>
								<div className={styles.taskTitle}>{user.lastName}</div>
								<div className={styles.taskTitle}>
									{user.role == 'engineer'
										? 'Инженер'
										: user.role == 'manager'
											? 'Менеджер'
											: 'Админ'}
								</div>

								{/* <div className={styles.date}>
									{user.createdAt
										? new Date(user.createdAt).toLocaleString()
										: '—'}
								</div> */}

								<div className={styles.email}>{user.email}</div>

								<div>
									<button
										className="px-3 py-1.5 rounded-md ml-4 bg-gradient-to-br to-blue-500/30 from-gray-500/10 text-white hover:to-blue-600/50 hover:from-gray-500/40 transition-all duration-300 cursor-pointer"
										onClick={() =>
											handleDelete(user.id, user.firstName, user.lastName)
										}
									>
										Удалить
									</button>
								</div>

								<div>
									<button
										className="px-3 py-1.5 rounded-md bg-gradient-to-br to-blue-500/30 from-gray-500/10 text-white hover:to-blue-600/50 hover:from-gray-500/40 transition-all duration-300 cursor-pointer"
										onClick={() => {
											if (typeof window !== 'undefined') {
												window.location.href = `users/update/${user.id}`
											}
										}}
									>
										редактировать
									</button>
								</div>
							</li>
						)
					})}
				</ul>
			</div>
		</div>
	)
}

export default UsersBanner
