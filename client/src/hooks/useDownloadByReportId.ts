import { getById } from '@/store/reports/reports.actions'
import { AppDispatch } from '@/store/store'
import { useState } from 'react'
import { useDispatch } from 'react-redux'

export const useDownloadByReportId = () => {
	const dispatch = useDispatch<AppDispatch>()
	const [downloadLoading, setDownloading] = useState<number | null>(null)

	const downloadReport = async (reportId: number) => {
		try {
			setDownloading(reportId)

			const reportResponse = await dispatch(getById(reportId)).unwrap()

			if (!reportResponse) {
				throw new Error('Отчет не найден')
			}

			if (!reportResponse.filePath) {
				throw new Error('Файл отчета не найден')
			}

			const downloadUrl = `http://localhost:5000${reportResponse.filePath}`
			const a = document.createElement('a')
			a.href = downloadUrl
			a.download = reportResponse.title || `report-${reportId}.pdf`
			a.target = '_blank'
			document.body.appendChild(a)
			a.click()
			document.body.removeChild(a)
		} catch (error) {
			console.error('Ошибка скачивания:', error)
			alert('Не удалось скачать отчет')
		} finally {
			setDownloading(null)
		}
	}

	return {
		downloadReport,
		downloadLoading,
		setDownloading
	}
}
