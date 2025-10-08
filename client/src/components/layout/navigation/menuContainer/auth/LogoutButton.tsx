'use client'
import MaterialIcon from '@/components/ui/MaterialIcon'
import Link from 'next/link'
import styles from './LogoutButton.module.scss'
import { AppDispatch } from '@/store/store'
import { useDispatch } from 'react-redux'
import { logout } from '@/store/user/user.actions'

const LogoutButton = () => {
	const dispatch = useDispatch<AppDispatch>()
	return (
		<li>
			<Link href="#" onClick={() => dispatch(logout())}>
				<MaterialIcon name="MdLogout" />
				<span>Выйти</span>
			</Link>
		</li>
	)
}

export default LogoutButton
