import Layout from '@/components/layout/Layout'
import { ReactNode } from 'react'

interface ProviderProps {
	children: ReactNode
}

const MainProvider = ({ children }: ProviderProps) => {
	return <Layout>{children}</Layout>
}

export default MainProvider
