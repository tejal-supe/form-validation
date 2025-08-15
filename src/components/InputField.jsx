import React from "react";

const InputField = ({ label, name, type, value, onChange, onBlur, error }) => {
  return (
    <div className="input-group">
      <label htmlFor={name}>{label}</label>
      <input
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        className={error ? "error" : ""}
      />
      {error && <div className="error-message">{error}</div>}
    </div>
  );
};

export default InputField;
