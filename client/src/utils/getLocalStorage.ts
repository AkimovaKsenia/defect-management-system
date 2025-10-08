export const getLocalStorage = () => {
	if (typeof window === 'undefined') return null
	if (typeof localStorage !== undefined) {
		const res = localStorage.getItem('user')
		return res ? JSON.parse(res) : null
	}
	return null
}
