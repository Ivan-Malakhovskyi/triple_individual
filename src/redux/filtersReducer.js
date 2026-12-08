export const filtersReducer = (state = { filters: "" }, action) => {
  switch (action.type) {
    case "filters/changeValue":
      return action.payload;

    default:
      return state;
  }
};
