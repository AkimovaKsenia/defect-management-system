'use client'
import ReduxToastr from 'react-redux-toastr'

const ReduxToast = () => {
	return (
		<ReduxToastr
			timeOut={4000}
			newestOnTop={false}
			preventDuplicates
			position="top-left"
			//   getState={(state) => state.toastr} // This is the default
			transitionIn="fadeIn"
			transitionOut="fadeOut"
			progressBar
			closeOnToastrClick
		/>
	)
}

export default ReduxToast
