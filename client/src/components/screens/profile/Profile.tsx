'use client'
import FormBanner from '@/components/ui/formBanner/FormBanner'
import { AppDispatch, RootState } from '@/store/store'
import Image from 'next/image'
import { useDispatch, useSelector } from 'react-redux'
import styles from './Profile.module.scss'
import cn from 'classnames'
import { Span } from 'next/dist/trace'

const Profile = () => {
	const { user, isLoading } = useSelector((state: RootState) => state.user)

	return (
		<div className={cn(styles.banner)}>
			<div className={styles.wrapper}>
				<div className={styles.content}>
					<Image
						src="/user.jpg"
						alt="user"
						width={200}
						height={200}
						className="rounded-full mb-5 mt-10"
					/>
					<div className={styles.title}>{user?.role}</div>
					<div className="text-lg">
						{' '}
						Email:
						<span className="ml-4 text-md">{user?.email}</span>
					</div>
					<div className="text-lg">
						{' '}
						Имя:
						<span className="ml-4 text-md">{user?.firstName}</span>
					</div>
					<div className="text-lg">
						{' '}
						Фамилия: <span className="ml-4 text-md">{user?.lastName}</span>
					</div>
				</div>
			</div>
			<div>
				<div className="text-lg mt-75">
					Задачи:
					{user?.assignedTasks ? (
						<div className="flex flex-col">
							{user?.assignedTasks?.map(task => {
								return <span className="ml-4 text-md">{task.title}</span>
							})}
						</div>
					) : (
						<>
							<span>отсутствуют</span>
						</>
					)}
				</div>
			</div>
		</div>
	)
}

export default Profile
