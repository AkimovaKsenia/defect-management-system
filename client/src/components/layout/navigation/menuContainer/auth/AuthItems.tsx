import { useAuth } from '@/hooks/useAuth'
import MenuItem from '../MenuItem'
import LogoutButton from './LogoutButton'
import styles from '../Menu.module.scss'

export const AuthItems = () => {
	const { user } = useAuth()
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
