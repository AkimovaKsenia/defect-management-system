import { reducer as toastrReducer } from 'react-redux-toastr'
import { reducer as userReducer } from './user/user.slice'
import { reducer as taskReducer } from './tasks/tasks.slice'
import { reducer as defectReducer } from './defects/defects.slice'

export const reducers = {
	toastr: toastrReducer,
	user: userReducer,
	task: taskReducer,
	defect: defectReducer
}
