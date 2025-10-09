'use client'
import MainBaner from '@/components/ui/mainBaner/MainBaner'
import MainButton from '@/components/ui/mainButtons/MainButton'
import Sceleton from '@/components/ui/sceleton/Sceleton'
import { AppDispatch, RootState } from '@/store/store'
import { getAllTasks } from '@/store/tasks/tasks.actions'
import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import styles from './Tasks.module.scss'
import cn from 'classnames'

const Tasks = () => {
	const dispatch = useDispatch<AppDispatch>()
	const { tasks, isLoading } = useSelector((state: RootState) => state.task)
	useEffect(() => {
		dispatch(getAllTasks())
	}, [dispatch])

	return (
		<div>
			<main className="flex flex-col gap-[32px] row-start-2 items-center sm:items-start">
				<span>Main</span>
				{isLoading ? (
					<Sceleton count={4} className="h-6 mt-4 w-4" />
				) : (
					<>
						<div className="flex items-start">
							<MainBaner
								mt="45px"
								tasks={tasks || []}
								title="Задачи"
								path="/task/update"
								defect={false}
							/>
							<div className={cn(styles.buttons, 'flex flex-col gap-10')}>
								<MainButton
									className="mt-15"
									onClick={() => {
										if (typeof window !== 'undefined') {
											window.location.href = '/task/create'
										}
									}}
								>
									Создать задачу
								</MainButton>
							</div>
						</div>
					</>
				)}
			</main>
		</div>
	)
}

export default Tasks
