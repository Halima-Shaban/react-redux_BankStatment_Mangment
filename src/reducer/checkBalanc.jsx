

const checkBalance = (state = { balance: 0 }, action) => {
  switch (action.type) {
    case 'CHECK_BALANCE':
      return { ...state, balance: state.balance };
    default:
      return state;
  }
};

export default checkBalance;
