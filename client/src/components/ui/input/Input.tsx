import { forwardRef, InputHTMLAttributes } from 'react'

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
	placeholder: string
	error?: any
	type?: string
}

const Input = forwardRef<HTMLInputElement, InputProps>(
	({ placeholder, ...rest }, ref) => {
		return (
			<div>
				<input
					ref={ref}
					placeholder={placeholder}
					className=" relative border bg-transparent w-full rounded-md mb-4 text-sm py-2 px-2"
					{...rest}
				/>
			</div>
			//errors
		)
	}
)

Input.displayName = 'Input'
export default Input
