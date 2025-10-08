import Tasks from '@/components/screens/tasks/Tasks'
import { Metadata } from 'next'

export const metadata: Metadata = {
	title: 'Tasks',
	description: 'Tasks page',
	openGraph: {
		title: 'Tasks',
		description: 'Tasks page',
		images: ['/og-image.jpg']
	}
}

export default function TaskPage() {
	return <Tasks />
}
