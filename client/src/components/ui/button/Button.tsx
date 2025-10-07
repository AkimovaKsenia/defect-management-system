import { ButtonHTMLAttributes, ReactNode } from 'react'
import styles from './Button.module.scss'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
	onClick: () => void
	children: ReactNode
	type?: 'submit' | 'reset' | 'button' | undefined
}

const Button = ({ onClick, type, children, ...rest }: ButtonProps) => {
	return (
		<button onClick={onClick} className={styles.button} {...rest}>
			{children}
		</button>
	)
}

export default Button
