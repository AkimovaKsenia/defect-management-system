import { IMenu } from './menu.interface'

export const mainMenu: IMenu = {
	title: 'Меню',
	items: [
		{
			title: 'Главная',
			link: '/',
			icon: 'MdBarChart'
		},
		{
			title: 'Дефекты',
			link: '/defect',
			icon: 'MdBuild'
		},
		{
			title: 'Задачи',
			link: '/task',
			icon: 'MdOutlineTask'
		}
	]
}

export const managerMenu: IMenu = {
	title: 'Меню',
	items: [
		{
			title: 'Главная',
			link: '/',
			icon: 'MdBarChart'
		},
		{
			title: 'Дефекты',
			link: '/defect',
			icon: 'MdBuild'
		},
		{
			title: 'Задачи',
			link: '/task',
			icon: 'MdOutlineTask'
		},
		{
			title: 'Отчеты',
			link: '/report',
			icon: 'MdReport'
		}
	]
}

export const profileMenu: IMenu = {
	title: 'Данные',
	items: [
		// {
		//   title: "Профиль",
		//   link: "/profile",
		//   icon: "MdHome",
		// },
	]
}
