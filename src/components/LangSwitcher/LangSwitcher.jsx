import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { changeLang } from "@/redux/actions";

const LangSwitcher = () => {
  const currentLang = useSelector(state => state.locale.lang);
  const dispatch = useDispatch();

  return (
    <div>
      <h3>Lang {currentLang}</h3>

      <select
        value={currentLang}
        onChange={e => dispatch(changeLang(e.target.value))}
      >
        <option value="uk">Uk</option>
        <option value="en">En</option>
        <option value="de">De</option>
      </select>
    </div>
  );
};

export default LangSwitcher;
