'use client'
import { useSelector } from 'react-redux'
import Menu from './Menu'
import { mainMenu, managerMenu, profileMenu } from './menu.data'
import { RootState } from '@/store/store'

const MenuContainer = () => {
	const { user } = useSelector((state: RootState) => state.user)
	return (
		<div>
			{user?.role === 'manager' ? (
				<>
					<Menu menu={managerMenu} />
					<Menu menu={profileMenu} />
				</>
			) : (
				<>
					<Menu menu={mainMenu} />
					<Menu menu={profileMenu} />
				</>
			)}
		</div>
	)
}

export default MenuContainer
