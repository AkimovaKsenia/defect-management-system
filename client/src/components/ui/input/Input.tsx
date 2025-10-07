import { InputHTMLAttributes } from 'react'

// interface Input{
//     placeholder:string
//     error?:any
//     type:string

// }

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {}

const Input = ({ ...rest }: InputProps) => {
	return (
		<div>
			<input className="border bg-transparent w-full rounded-md mb-4 text-sm py-2 px-2" />
		</div>
		//errors
	)
}

export default Input
