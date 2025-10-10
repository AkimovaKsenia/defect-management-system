import { ReactNode, SelectHTMLAttributes } from 'react'
import styles from './Select.module.scss'

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
	children: ReactNode
}

const Select = ({ children, ...rest }: SelectProps) => {
	return (
		<select style={{ color: '#b8b8b8' }} className={styles.select} {...rest}>
			{children}
		</select>
	)
}

export default Select
