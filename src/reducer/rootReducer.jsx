import { combineReducers } from 'redux'
import bankReducer from './bankReducer'
import Auth from './authReducer'

const rootReducer = combineReducers({
  bank: bankReducer,
  auth: Auth,
})

export default rootReducer
