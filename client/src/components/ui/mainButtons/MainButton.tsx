import { ReactNode } from 'react'
import Button from '../button/Button'
import styles from './MainButton.module.scss'
import cn from 'classnames'

interface MainButtonProps {
	children: ReactNode
	className?: string
	onClick?: () => void
}

const MainButton = ({ children, className, onClick }: MainButtonProps) => {
	return (
		<Button
			onClick={onClick ? onClick : () => {}}
			className={cn(styles.button, className)}
		>
			<span className={cn(styles.text)}>{children}</span>
		</Button>
	)
}

export default MainButton
