'use client'

import MainButton from '@/components/ui/mainButtons/MainButton'
import ReportBanner from '@/components/ui/reportBanner/ReportBanner'
import Sceleton from '@/components/ui/sceleton/Sceleton'
import { getAllReports } from '@/store/reports/reports.actions'
import { AppDispatch, RootState } from '@/store/store'
import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import cn from 'classnames'
import styles from './Reports.module.scss'

const Reports = () => {
	const dispatch = useDispatch<AppDispatch>()
	const { reports } = useSelector((state: RootState) => state.report)
	useEffect(() => {
		dispatch(getAllReports())
	}, [dispatch])

	console.log(reports)
	return (
		<div>
			<main className="flex flex-col gap-[32px] row-start-2 items-center sm:items-start">
				<span>Отчеты</span>

				<>
					<div className="flex start-center">
						<ReportBanner title="Отчеты" mt="45px" reports={reports || []} />
						<div className={cn(styles.buttons, 'flex flex-col gap-10')}>
							<MainButton
								className="mt-15"
								onClick={() => {
									if (typeof window !== 'undefined') {
										window.location.href = '/report/create'
									}
								}}
							>
								Создать отчет
							</MainButton>
						</div>
					</div>
				</>
			</main>
		</div>
	)
}

export default Reports
