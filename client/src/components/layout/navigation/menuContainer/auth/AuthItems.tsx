'use client'
import { useAuth } from '@/hooks/useAuth'
import MenuItem from '../MenuItem'
import LogoutButton from './LogoutButton'
import styles from '../Menu.module.scss'
import { useEffect, useState } from 'react'

export const AuthItems = () => {
	const { user } = useAuth()
	const [isClient, setIsClient] = useState(false)

	useEffect(() => {
		setIsClient(true)
	}, [])

	if (!isClient) return null

	return user ? (
		<ul className={styles.ul}>
			<MenuItem
				item={{ title: 'Профиль', icon: 'MdSettings', link: '/profile' }}
			/>
			<LogoutButton />
		</ul>
	) : (
		<ul className={styles.ul}>
			<MenuItem item={{ title: 'Войти', icon: 'MdLogin', link: '/auth' }} />
		</ul>
	)
}
