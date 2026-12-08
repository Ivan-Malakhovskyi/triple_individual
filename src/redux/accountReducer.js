export const accountReducer = (state = { balance: Number(0) }, action) => {
  switch (action.type) {
    case "account/deposit":
      return {
        ...state,
        balance: (state.balance += action.payload),
      };

    case "account/withdraw":
      return {
        ...state,
        balance: state.balance - action.payload,
      };

    default:
      return state;
  }
};
