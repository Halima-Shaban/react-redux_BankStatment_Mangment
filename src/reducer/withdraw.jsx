
export const withdraw = (state = { balance: 0 }, action) => {
      switch (action.type) {
    case 'WITHDRAW':
      return { ...state, balance: state.balance - action.payload };
    default:
      return state;
  }
};
 