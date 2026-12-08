export const changeLang = value => {
  return {
    type: "locale/changeLang",
    payload: value,
  };
};

export const changeValue = value => {
  return {
    type: "filters/changeValue",
    payload: value,
  };
};

export const deposit = value => {
  return {
    type: "account/deposit",
    payload: value,
  };
};

export const withdraw = value => {
  return {
    type: "account/withdraw",
    payload: value,
  };
};

export const increment = () => ({ type: "INCREMENT" });
export const decrement = () => ({ type: "DECREMENT" });
