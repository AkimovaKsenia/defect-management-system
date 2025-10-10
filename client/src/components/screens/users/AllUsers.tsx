'use client'
import MainButton from '@/components/ui/mainButtons/MainButton'
import UsersBanner from '@/components/ui/usersBanner/usersBanner'
import { useAuth } from '@/hooks/useAuth'
import { IUser } from '@/shared/type/types'
import { AppDispatch, RootState } from '@/store/store'
import { deleteUser, getAllUsers } from '@/store/user/user.actions'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'

const AllUsers = () => {
	const [users, setUsers] = useState<IUser[]>()

	const { user } = useAuth()

	if (!user?.role || user?.role != 'admin') {
		return (
			<div>
				<div>Страница недоступна менеджерам</div>
				<div>
					Войдите как администратор{' '}
					<Link href="/auth" className="text-red-500">
						Ссылка
					</Link>
				</div>
			</div>
		)
	}
	const dispatch = useDispatch<AppDispatch>()

	useEffect(() => {
		const fetchEng = async () => {
			try {
				const res = await dispatch(getAllUsers()).unwrap()

				setUsers(res)
			} catch (err) {
				console.error(err)
			}
		}
		fetchEng()
	}, [dispatch])
	console.log(users)
	return (
		<div>
			<main className="flex flex-col gap-[32px] row-start-2 items-center sm:items-start">
				<span>Main</span>

				<div className="flex items-start">
					<UsersBanner mt="45px" users={users || []} title="Пользователи" />
				</div>
			</main>
		</div>
	)
}

export default AllUsers
