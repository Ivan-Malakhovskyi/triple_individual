export const counterReducer = (state = { count: 0 }, action) => {
  switch (action.type) {
    case "counter/INCREMENT":
      return {
        ...state,
        count: state.count + action.payload,
      };
    case "counter/DECREMENT":
      return {
        ...state,
        count: state.count - action.payload,
      };

    default:
      return state;
  }
};
