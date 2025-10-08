import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
	poweredByHeader: false,
	optimizeFonts: false,

	env: {
		APP_URL: process.env.REACT_APP_URL,
		APP_ENV: process.env.REACT_APP_ENV,
		APP_SERVER_URL: process.env.REACT_APP_SERVER_URL
	}

	// Проксирование URL
	// async rewrites() {
	// 	return [
	// 		{
	// 			source: '/:path*',
	// 			destination: 'http://localhost:5000/:path*'
	// 		},

	// 		{
	// 			source: '/uploads/:path*',
	// 			destination: 'http://localhost:5000/uploads/:path*'
	// 		}
	// 	]
	// }
}

export default nextConfig
