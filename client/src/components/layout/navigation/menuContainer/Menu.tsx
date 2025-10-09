'use client'
import { IMenu } from './menu.interface'
import MenuItem from './MenuItem'
import styles from './Menu.module.scss'
import { useAuth } from '@/hooks/useAuth'
import { AuthItems } from './auth/AuthItems'

interface MenuProps {
	menu: IMenu
}

const Menu = ({ menu }: MenuProps) => {
	if (menu.title === 'Данные') {
		return (
			<div className={styles.main}>
				<div>{menu.title}</div>
				<AuthItems />
			</div>
		)
	}
	return (
		<div className={styles.main}>
			<div>{menu.title}</div>
			<ul>
				{menu.items.map(item => {
					return <MenuItem item={item} key={item.link} />
				})}
			</ul>
		</div>
	)
}

export default Menu
