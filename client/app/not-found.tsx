import { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
	title: 'Page not found',
	description: 'Page not found',
	openGraph: {
		title: 'Page not found',
		description: 'Page not found',
		images: ['/og-image.jpg']
	}
}

const Error404 = () => {
	return (
		<div className="relative flex flex-col items-center justify-center h-screen bg-[#0e0e18] text-white overflow-hidden">
			<div className="absolute inset-0 flex items-center justify-center">
				{/* <div className="w-[600px] h-[600px] bg-gray-700/20 rounded-full blur-3xl animate-pulse"></div> */}
				{/* <div className="w-[400px] h-[400px] bg-gray-700/20 rounded-full blur-2xl animate-pulse delay-1000"></div> */}
			</div>

			<div className="relative z-10 flex flex-col items-center text-center px-6 -mt-30">
				<h1 className="text-[8rem] font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-gray-300 to-red-700 drop-shadow-lg">
					404
				</h1>
				<p className="text-6xl mb-4 animate-bounce">😢</p>
				<p className="text-xl text-gray-300 mb-6">
					Упс! Такой страницы не существует.
				</p>

				<Link
					href="/"
					className="px-6 py-3 bg-red-600/20 hover:bg-red-500/30 text-white-400 border border-red-500/40 rounded-2xl transition-all duration-300 backdrop-blur-md"
				>
					Вернуться на главную
				</Link>
			</div>
		</div>
	)
}

export default Error404
