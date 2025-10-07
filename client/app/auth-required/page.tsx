import { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
	title: 'Авторизация',
	description: 'Пожалуйста, авторизуйтесь',
	openGraph: {
		title: 'Авторизация',
		description: 'Пожалуйста, авторизуйтесь',
		images: ['/og-image.jpg']
	}
}

const AuthRequiredPage = () => {
	return (
		<div className="relative flex flex-col items-center justify-center h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-950 text-white overflow-hidden">
			{/* Градиентное свечение */}
			<div className="absolute inset-0 flex items-center justify-center">
				<div className="w-[600px] h-[600px] bg-blue-700/10 rounded-full blur-3xl animate-pulse"></div>
			</div>

			{/* Основной контент */}
			<div className="relative z-10 flex flex-col items-center text-center px-6">
				<h1 className="text-[6rem] font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-500 via-gray-300 to-blue-700 drop-shadow-lg">
					🔒
				</h1>
				<p className="text-4xl mb-4 animate-bounce">Авторизация</p>
				<p className="text-xl text-gray-300 mb-6">
					Пожалуйста, авторизуйтесь, чтобы продолжить.
				</p>

				<Link
					href="/auth"
					className="px-6 py-3 bg-blue-600/20 hover:bg-blue-500/30 text-white border border-blue-500/40 rounded-2xl transition-all duration-300 backdrop-blur-md"
				>
					Войти
				</Link>
			</div>
		</div>
	)
}

export default AuthRequiredPage
