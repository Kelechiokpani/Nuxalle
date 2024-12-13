import React from "react";
import BeatLoader from "react-spinners/BeatLoader";

const Loader = ({
  color = "#ffffff",
  loading = true,
  size = 150,
  cssOverride = {},
}) => {
  return (
    <BeatLoader
      color={color}
      loading={loading}
      cssOverride={cssOverride}
      size={size}
      aria-label="Loading Spinner"
      data-testid="loader"
    />
  );
};

export default Loader;
