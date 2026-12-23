import React from "react";
import { RotatingLines } from "react-loader-spinner";

export const Spinner = ({ height = 96, width = 96 }) => {
  return (
    <RotatingLines
      visible={true}
      color="grey"
      width={width}
      height={height}
      strokeWidth="5"
      animationDuration="0.75"
      ariaLabel="rotating-lines-loading"
      wrapperStyle={{ display: "flex", justifyContent: "center" }}
      wrapperClass=""
    />
  );
};
