'use client'
import styles from './MainBaner.module.scss'
import cn from 'classnames'
import { IDefect, ITask } from '@/shared/type/types'
import Image from 'next/image'
import { useState } from 'react'
import { useDownloadReport } from '@/hooks/useDownloadReport'
import { useAuth } from '@/hooks/useAuth'

interface MainBanerProps {
	mt?: string
	tasks: ITask[] | IDefect[]
	title: string
	path?: string | null
	defect?: boolean
	report?: boolean
}

const MainBaner = ({
	mt,
	tasks,
	title,
	path,
	defect,
	report
}: MainBanerProps) => {
	const { downloadReport, downloadLoading } = useDownloadReport()
	const { user } = useAuth()
	return (
		<div className={cn(styles.banner, `mt-[${mt}]`)} style={{ marginTop: mt }}>
			<div className={styles.title}>{title}</div>
			<div className={styles.content}>
				<ul className={styles.list}>
					{tasks?.map(task => {
						const isDefect = (task: ITask | IDefect): task is IDefect => {
							return 'endAt' in task || task.filePath !== undefined
						}
						console.log(task.user?.id, user?.id)

						return (
							<li key={task.id} className={styles.item}>
								<div className={styles.taskTitle}>{task.title}</div>

								<div className={styles.date}>
									{task.createdAt
										? new Date(task.createdAt).toLocaleString()
										: '—'}
								</div>

								<div className="">
									{isDefect(task) && defect ? (
										<div className="relative">
											{task.filePath && (
												<div className="relative w-[100px] h-[100px] relative mx-8">
													<Image
														src={`http://localhost:5000${task.filePath}`}
														alt={task.title}
														fill
														objectFit="cover"
														className="brightness-75 absolute rounded-lg object-cover"
													/>
												</div>
											)}
											{isDefect(task) && !task.filePath && (
												<div className="w-[100px] h-[100px] bg-gray-200 rounded-lg flex items-center justify-center mx-8">
													<span className="text-gray-500 text-xs">
														Нет фото
													</span>
												</div>
											)}
										</div>
									) : (
										<div className="w-[50px] h-[80px]"></div>
									)}
								</div>
								{!isDefect(task) ? (
									<div className={styles.date}>
										{task.endAt ? new Date(task.endAt).toLocaleString() : '—'}
									</div>
								) : (
									''
								)}

								<div className={styles.status}>{task.status}</div>
								<div>
									{path &&
										task.user?.id == user?.id &&
										user?.role == 'engineer' && (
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
										(user?.role == 'manager' || user?.role == 'admin') && (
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
										task.user?.id != user?.id &&
										user?.role == 'engineer' && (
											<span className="text-red-500 px-3 py-1.5 text-[16px]">
												{' '}
												Нет прав на редактирование!
											</span>
										)}
								</div>
								<div>
									{report && (
										<button
											className="px-3 py-1.5 rounded-md bg-gradient-to-br to-blue-500/30 from-gray-500/10 text-white hover:to-blue-600/50 hover:from-gray-500/40 transition-all duration-300 cursor-pointer"
											onClick={() => downloadReport(task.id)}
											disabled={downloadLoading === task.id}
										>
											{downloadLoading === task.id
												? 'Скачивание...'
												: 'Посмотреть отчет'}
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

export default MainBaner
