export const filtersReducer = (state = { filters: "" }, action) => {
  switch (action.type) {
    case "filters/changeValue":
      return { ...state, filters: action.payload };

    default:
      return state;
  }
};
