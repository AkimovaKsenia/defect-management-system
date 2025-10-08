'use client'
import Layout from '@/components/layout/Layout'
import ReduxToast from '@/components/ui/ReduxToast'
import { store } from '@/store/store'
import { ReactNode } from 'react'
import { Provider } from 'react-redux'

interface ProviderProps {
	children: ReactNode
}

const MainProvider = ({ children }: ProviderProps) => {
	return (
		<Provider store={store}>
			<ReduxToast />
			<Layout>{children}</Layout>
		</Provider>
	)
}

export default MainProvider
