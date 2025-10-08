// 'use client'
// import { useDispatch, useSelector } from 'react-redux'
// import styles from './MainBaner.module.scss'
// import { AppDispatch, RootState } from '@/store/store'
// import { getByMonth } from '@/store/tasks/tasks.actions'
// import { useEffect } from 'react'
// import cn from 'classnames'
// import { IDefect, ITask } from '@/shared/type/types'

// interface MainBanerProps {
// 	mt?: string
// 	tasks: ITask[] | IDefect[]
// 	title: string
// }

// const MainBaner = ({ mt, tasks, title }: MainBanerProps) => {
// 	return (
// 		<div className={cn(styles.banner, `mt-[${mt}]`)} style={{ marginTop: mt }}>
// 			<div>{title}</div>
// 			<div>
// 				<ul className="mt-12">
// 					{tasks?.map(task => {
// 						const isDefect = (task: ITask | IDefect): task is IDefect => {
// 							return 'endAt' in task
// 						}
// 						return (
// 							<li key={task.id} className="flex gap-10 text-md mt-5">
// 								<div>{task.title} </div>
// 								<div>
// 									{!isDefect(task) && task.endAt
// 										? new Date(task.endAt).toLocaleString()
// 										: '—'}
// 								</div>
// 								<div>{task.status}</div>
// 							</li>
// 						)
// 					})}
// 				</ul>
// 			</div>
// 		</div>
// 	)
// }

// export default MainBaner

'use client'
import { useDispatch, useSelector } from 'react-redux'
import styles from './MainBaner.module.scss'
import { AppDispatch, RootState } from '@/store/store'
import { getByMonth } from '@/store/tasks/tasks.actions'
import { useEffect } from 'react'
import cn from 'classnames'
import { IDefect, ITask } from '@/shared/type/types'

interface MainBanerProps {
	mt?: string
	tasks: ITask[] | IDefect[]
	title: string
	path?: string | null
}

const MainBaner = ({ mt, tasks, title, path }: MainBanerProps) => {
	return (
		<div className={cn(styles.banner, `mt-[${mt}]`)} style={{ marginTop: mt }}>
			<div className={styles.title}>{title}</div>
			<div className={styles.content}>
				<ul className={styles.list}>
					{tasks?.map(task => {
						const isDefect = (task: ITask | IDefect): task is IDefect => {
							return 'endAt' in task
						}
						return (
							<li key={task.id} className={styles.item}>
								<div className={styles.taskTitle}>{task.title}</div>
								<div className={styles.date}>
									{!isDefect(task) && task.createdAt
										? new Date(task.createdAt).toLocaleString()
										: '—'}
								</div>
								<div className={styles.date}>
									{!isDefect(task) && task.endAt
										? new Date(task.endAt).toLocaleString()
										: '—'}
								</div>

								<div className={styles.status}>{task.status}</div>
								{path && (
									<button
										onClick={() => {
											if (typeof window !== 'undefined') {
												window.location.href = `${path}/${task.id}`
											}
										}}
									>
										редактировать
									</button>
								)}
							</li>
						)
					})}
				</ul>
			</div>
		</div>
	)
}

export default MainBaner
