'use client'
import styles from './TaskBanner.module.scss'
import cn from 'classnames'
import { IDefect, ITask } from '@/shared/type/types'
import Image from 'next/image'
import { useState } from 'react'
import { useDownloadReport } from '@/hooks/useDownloadReport'
import { useAuth } from '@/hooks/useAuth'

interface TaskBannerProps {
	mt?: string
	tasks: ITask[]
	title: string
	path?: string | null
}

const TaskBanner = ({ mt, tasks, title, path }: TaskBannerProps) => {
	const { user } = useAuth()
	return (
		<div className={cn(styles.banner, `mt-[${mt}]`)} style={{ marginTop: mt }}>
			<div className={styles.title}>{title}</div>
			<div className={styles.content}>
				<ul className={styles.list}>
					{tasks?.map(task => {
						console.log(task?.user?.id!, user?.id)
						return (
							<li key={task.id} className={styles.item}>
								<div className={styles.taskTitle}>{task.title}</div>

								<div className={styles.date}>
									{task.createdAt
										? new Date(task.createdAt).toLocaleString()
										: '—'}
								</div>

								{
									<div className={styles.date}>
										{task.endAt ? new Date(task.endAt).toLocaleString() : '—'}
									</div>
								}

								<div className={styles.status}>{task.status}</div>
								<div className="flex flex-col items-center">
									{path &&
										task.status == 'Активная' &&
										task.user.id == user?.id && (
											<button
												className="px-3 py-1.5 rounded-md bg-gradient-to-br to-blue-500/30 from-gray-500/10 text-white hover:to-blue-600/50 hover:from-gray-500/40 transition-all duration-300 cursor-pointer"
												onClick={() => {
													if (typeof window !== 'undefined') {
														window.location.href = `${path}/${task.id}`
													}
												}}
											>
												редактировать
											</button>
										)}
									{path &&
										task.status == 'Активная' &&
										task.user.id != user?.id && (
											<span className="text-red-500 px-3 text-[16px]">
												{' '}
												Нет прав на редактирование!
											</span>
										)}
									{path && task.status == 'Завершена' && (
										<button
											className="px-3 py-1.5 rounded-md text-[16px] bg-gradient-to-br to-blue-500/30 w-33 from-gray-500/10 text-white hover:to-blue-600/50 hover:from-gray-500/40 transition-all duration-300 cursor-pointer"
											onClick={() => {
												if (typeof window !== 'undefined') {
													window.location.href = `task/${task.id}`
												}
											}}
										>
											Подробнее
										</button>
									)}
								</div>
							</li>
						)
					})}
				</ul>
			</div>
		</div>
	)
}

export default TaskBanner
