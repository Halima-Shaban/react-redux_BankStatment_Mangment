const initialState = {
  balance: 0,
}

const bankReducer = (state = initialState, action) => {
  switch (action.type) {
    case 'DEPOSIT':
      return { ...state, balance: state.balance + Number(action.payload) }
    case 'WITHDRAW':
      return { ...state, balance: Math.max(state.balance - Number(action.payload), 0) }
    case 'LOGOUT':
      return initialState
    case 'CHECK_BALANCE':
      return state
    default:
      return state
  }
}

export default bankReducer
