'use client'
import { useForm } from 'react-hook-form'
import { IAuthInput } from './auth.interface'
import Input from '@/components/ui/input/Input'
import styles from './Auth.module.scss'
import Button from '@/components/ui/button/Button'
import { useDispatch } from 'react-redux'
import { useState } from 'react'
import { login, register as registerUser } from '@/store/user/user.actions'
import { AppDispatch } from '@/store/store'

const Auth = () => {
	const [type, setType] = useState<'login' | 'register'>('register')
	const dispatch = useDispatch<AppDispatch>()
	const {
		register,
		handleSubmit,
		formState: { errors }
	} = useForm<IAuthInput>({ mode: 'onChange' })
	const onSubmit = (data: IAuthInput) => {
		console.log(data, { email: data.email, password: data.password })
		if (type == 'register') {
			dispatch(registerUser({ email: data.email, password: data.password }))
		} else if (type == 'login') {
			dispatch(login({ email: data.email, password: data.password }))
		}
	}

	return (
		<section className="mt-[30vh]">
			<form
				onSubmit={handleSubmit(onSubmit)}
				className="flex flex-col w-1/3 mx-auto text-center bg-gray-700 py-10 px-10 rounded-md"
			>
				<Input {...register('email')} placeholder="email" />
				{errors?.email && <p>{errors.email.message}</p>}

				<Input {...register('password')} placeholder="password" />
				<div className={styles.buttons}>
					<Button type="submit" onClick={() => setType('login')}>
						Логин
					</Button>
					<Button type="submit" onClick={() => setType('register')}>
						Регистрация
					</Button>
				</div>
			</form>
		</section>
	)
}

export default Auth
