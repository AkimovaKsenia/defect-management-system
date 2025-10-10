'use client'
import MainBaner from '@/components/ui/mainBaner/MainBaner'
import MainButton from '@/components/ui/mainButtons/MainButton'
import styles from './Home.module.scss'
import cn from 'classnames'
import { useDispatch, useSelector } from 'react-redux'
import { AppDispatch, RootState } from '@/store/store'
import { useEffect, useState } from 'react'
import { getByMonth } from '@/store/tasks/tasks.actions'
import Sceleton from '@/components/ui/sceleton/Sceleton'
import { ITask } from '@/shared/type/types'
import { useAuth } from '@/hooks/useAuth'
import Link from 'next/link'

const Home = () => {
	const [tasks, setTasks] = useState<ITask[]>()
	const dispatch = useDispatch<AppDispatch>()
	const { isLoading } = useSelector((state: RootState) => state.task)
	const { user } = useAuth()
	if (!user) {
		return (
			<div>
				Сначала авторизуйтесь !{' '}
				<Link className="text-red-500" href="/auth">
					Ссылка
				</Link>
			</div>
		)
	}

	useEffect(() => {
		const fetchTasks = async () => {
			try {
				const res = await dispatch(getByMonth()).unwrap()
				setTasks(res)
			} catch (err) {
				console.error(err)
			}
		}
		fetchTasks()
	}, [dispatch])

	console.log(tasks)

	if (user?.role == 'engineer') {
		return (
			<div>
				<div>Просмотр статистики доступен только для администраторов</div>
				<div>
					<span>
						Войдите как администратор{' '}
						<Link className="text-red-500" href="/auth">
							Ссылка
						</Link>
					</span>
				</div>
			</div>
		)
	}
	return (
		<div>
			<main className="flex flex-col gap-[32px] row-start-2 items-center sm:items-start">
				<span>Main</span>
				{isLoading ? (
					<Sceleton count={4} className="h-6 mt-4 w-4" />
				) : (
					<>
						<div className="flex start-center">
							<MainBaner
								mt="45px"
								tasks={tasks || []}
								title="Выполненные задачи за месяц"
								report={true}
							/>
							<div className={cn(styles.buttons, 'flex flex-col gap-10')}>
								<MainButton
									className="mt-15"
									onClick={() => {
										if (typeof window !== 'undefined') {
											window.location.href = '/statistics'
										}
									}}
								>
									Статистика
								</MainButton>
								<MainButton
									onClick={() => {
										if (typeof window !== 'undefined') {
											window.location.href = '/users'
										}
									}}
								>
									Пользователи
								</MainButton>
							</div>
						</div>
					</>
				)}
			</main>
		</div>
	)
}

export default Home
