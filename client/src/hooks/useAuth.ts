import { RootState } from '@/store/store'
import { TypedUseSelectorHook, useSelector } from 'react-redux'

const useTypedSelector: TypedUseSelectorHook<RootState> = useSelector

export const useAuth = () => {
	const user = useTypedSelector(state => state.user)
	return user
}
