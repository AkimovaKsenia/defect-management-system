'use client'
import MainBaner from '@/components/ui/mainBaner/MainBaner'
import MainButton from '@/components/ui/mainButtons/MainButton'
import Sceleton from '@/components/ui/sceleton/Sceleton'
import { AppDispatch, RootState } from '@/store/store'
import { getAllTasks } from '@/store/tasks/tasks.actions'
import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import styles from './Defects.module.scss'
import cn from 'classnames'
import { getAllDefects } from '@/store/defects/defects.actions'
import { useAuth } from '@/hooks/useAuth'
import Link from 'next/link'
const Defects = () => {
	const dispatch = useDispatch<AppDispatch>()
	const { defects, isLoading } = useSelector((state: RootState) => state.defect)
	useEffect(() => {
		dispatch(getAllDefects())
	}, [dispatch])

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
	return (
		<div>
			<main className="flex flex-col gap-[32px] row-start-2 items-center sm:items-start">
				{user?.role == 'manager' ? (
					<div>
						Для создания дефекта войдите как администратор или инженер
						<Link href="/auth" className="text-red-500">
							{' '}
							Ссылка
						</Link>
					</div>
				) : (
					<span>Main</span>
				)}

				{isLoading ? (
					<Sceleton count={4} className="h-6 mt-4 w-4" />
				) : (
					<>
						<div className="flex items-start">
							<MainBaner
								mt="45px"
								tasks={defects || []}
								title="Дефекты"
								path="/defect/update"
								defect={true}
							/>
							{user?.role != 'manager' && (
								<div className={cn(styles.buttons, 'flex flex-col gap-10')}>
									<MainButton
										className="mt-15"
										onClick={() => {
											if (typeof window !== 'undefined') {
												window.location.href = '/defect/create'
											}
										}}
									>
										Создать дефект
									</MainButton>
								</div>
							)}
						</div>
					</>
				)}
			</main>
		</div>
	)
}

export default Defects
