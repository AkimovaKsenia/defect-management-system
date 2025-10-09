'use client'
import { ReactNode } from 'react'
import styles from './Layout.module.scss'
import Navigation from './navigation/Navigation'
import { usePathname } from 'next/navigation'

interface LayoutProps {
	children: ReactNode
}

const Layout = ({ children }: LayoutProps) => {
	const pathname = usePathname()
	const paths = ['/defect', '/task', '/report', '/users', '/profile']
	const checkPath =
		paths.some(path => pathname.includes(path)) || pathname === '/'
	if (!checkPath) {
		return <>{children}</>
	}

	return (
		<div className={styles.layout}>
			<Navigation />
			<div>{children}</div>
		</div>
	)
}

export default Layout
