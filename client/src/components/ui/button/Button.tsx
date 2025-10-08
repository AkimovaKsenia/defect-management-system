import { ButtonHTMLAttributes, ReactNode } from 'react'
import styles from './Button.module.scss'
import cn from 'classnames'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
	onClick: () => void
	children: ReactNode
	className?: string
	type?: 'submit' | 'reset' | 'button' | undefined
}

const Button = ({
	onClick,
	type,
	children,
	className,
	...rest
}: ButtonProps) => {
	return (
		<button
			onClick={onClick}
			className={cn(styles.button, className)}
			{...rest}
		>
			{children}
		</button>
	)
}

export default Button
