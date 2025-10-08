import Defects from '@/components/screens/defects/Defects'
import { Metadata } from 'next'

export const metadata: Metadata = {
	title: 'Defects',
	description: 'Defects page',
	openGraph: {
		title: 'Defects',
		description: 'Defects page',
		images: ['/og-image.jpg']
	}
}

export default function DefectPage() {
	return <Defects />
}
