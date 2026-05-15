

const deposit = (state = { balance: 0 }, action) => {
  switch (action.type) {
    case 'DEPOSIT':
      return { ...state, balance: state.balance + action.payload };
    default:
      return state;
  }
};

export default deposit;