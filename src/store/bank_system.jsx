import { legacy_createStore as createStore } from 'redux'
import rootReducer from '../reducer/rootReducer'

const bankSystem = createStore(
  rootReducer,
  window.__REDUX_DEVTOOLS_EXTENSION__ && window.__REDUX_DEVTOOLS_EXTENSION__(),
)

export default bankSystem
