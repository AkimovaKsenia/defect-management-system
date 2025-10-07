'use client'
import { useForm } from 'react-hook-form'
import { IAuthInput } from './auth.interface'
import Input from '@/components/ui/input/Input'
import styles from './Auth.module.scss'
import Button from '@/components/ui/button/Button'

const Auth = () => {
	const {
		register,
		handleSubmit,
		formState: { errors }
	} = useForm<IAuthInput>({ mode: 'onChange' })
	const onSubmit = handleSubmit(data => console.log(data))
	return (
		<section className="mt-[30vh]">
			<form
				onSubmit={onSubmit}
				className="flex flex-col w-1/3 mx-auto text-center bg-gray-700 py-10 px-10 rounded-md"
			>
				<Input {...register('email')} placeholder="email" />
				{errors?.email && <p>{errors.email.message}</p>}

				<Input {...register('password')} placeholder="password" />
				<div className={styles.buttons}>
					<Button onClick={() => {}}>Логин</Button>
					<Button onClick={() => {}}>Регистрация</Button>
				</div>
			</form>
		</section>
	)
}

export default Auth
