import Home from '@/components/screens/home/Home'
import { Metadata } from 'next'

export const metadata: Metadata = {
	title: 'Home',
	description: 'Report page',
	openGraph: {
		title: 'Home',
		description: 'Home',
		images: ['/og-image.jpg']
	}
}

export default function HomePage() {
	return <Home />
}
