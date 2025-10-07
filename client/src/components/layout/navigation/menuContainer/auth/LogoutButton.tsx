'use client'
import MaterialIcon from '@/components/ui/MaterialIcon'
import Link from 'next/link'
import styles from './LogoutButton.module.scss'
const LogoutButton = () => {
	return (
		<li>
			<Link href="#" onClick={() => {}}>
				<MaterialIcon name="MdLogout" />
				<span>Выйти</span>
			</Link>
		</li>
	)
}

export default LogoutButton
