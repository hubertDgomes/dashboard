import React from "react";

const Inputs = ({ titles, placeholder, onChange }) => {
  return (
    <>
      <fieldset className="fieldset">
        <legend className="fieldset-legend">{titles}</legend>
        <input
          type="text"
          className="input w-90"
          placeholder={placeholder}
          onChange={onChange}
        />
      </fieldset>
    </>
  );
};

export default Inputs;
