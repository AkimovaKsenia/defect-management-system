import { forwardRef, InputHTMLAttributes } from 'react'

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
	placeholder: string
	error?: any
	type?: string
	fullWidth?: boolean
}

const Input = forwardRef<HTMLInputElement, InputProps>(
	({ placeholder, fullWidth, ...rest }, ref) => {
		return (
			<div>
				<input
					ref={ref}
					placeholder={placeholder}
					className={` relative border bg-transparent rounded-md mb-4 text-sm py-2.5 px-2 ${
						fullWidth ? 'w-full' : 'w-100'
					}`}
					{...rest}
				/>
			</div>
			//errors
		)
	}
)

Input.displayName = 'Input'
export default Input
