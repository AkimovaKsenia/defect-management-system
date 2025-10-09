'use client'
import styles from './ReportBanner.module.scss'
import cn from 'classnames'
import { IDefect, IReport, ITask } from '@/shared/type/types'
import { useDownloadReport } from '@/hooks/useDownloadReport'
import { useDownloadByReportId } from '@/hooks/useDownloadByReportId'

interface ReportBanerProps {
	mt?: string
	reports: IReport[]
	title: string
}

const ReportBanner = ({ mt, reports, title }: ReportBanerProps) => {
	const { downloadReport, downloadLoading } = useDownloadByReportId()

	return (
		<div className={cn(styles.banner, `mt-[${mt}]`)} style={{ marginTop: mt }}>
			<div className={styles.title}>{title}</div>
			<div className={styles.content}>
				<ul className={styles.list}>
					{reports?.map(task => {
						return (
							<li key={task.id} className={styles.item}>
								<div className={styles.taskTitle}>{task.title}</div>

								<div className={styles.date}>
									{task.createdAt
										? new Date(task.createdAt).toLocaleString()
										: '—'}
								</div>

								<div className={styles.status}>{task.description}</div>
								<div>
									<button
										className="px-3 py-1.5 rounded-md bg-gradient-to-br to-blue-500/30 from-gray-500/10 text-white hover:to-blue-600/50 hover:from-gray-500/40 transition-all duration-300 cursor-pointer"
										onClick={() => {
											if (typeof window !== 'undefined') {
												window.location.href = `report/update/${task.id}`
											}
										}}
									>
										редактировать
									</button>
								</div>
								<div>
									<button
										className="px-3 py-1.5 rounded-md bg-gradient-to-br to-blue-500/30 from-gray-500/10 text-white hover:to-blue-600/50 hover:from-gray-500/40 transition-all duration-300 cursor-pointer"
										onClick={() => downloadReport(task.id)}
										disabled={downloadLoading === task.id}
									>
										{downloadLoading === task.id
											? 'Скачивание...'
											: 'Посмотреть отчет'}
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

export default ReportBanner
