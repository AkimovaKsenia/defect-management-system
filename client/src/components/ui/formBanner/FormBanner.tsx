'use client'
import { useDispatch, useSelector } from 'react-redux'
import styles from './FormBaner.module.scss'
import { AppDispatch, RootState } from '@/store/store'
import { getByMonth } from '@/store/tasks/tasks.actions'
import { ReactNode, useEffect } from 'react'
import cn from 'classnames'
import { ITask } from '@/shared/type/types'

interface FormBannerProps {
	mt?: string
	title: string
	children: ReactNode
}

const FormBanner = ({ mt, title, children }: FormBannerProps) => {
	return (
		<div className={cn(styles.banner)} style={{ marginTop: mt }}>
			<div className={styles.content}>
				<div className={styles.title}>{title}</div>
				{children}
			</div>
		</div>
	)
}

export default FormBanner
