const InputField = ({ type, label, value, onChange }) => {
  return (
    <div className="input-wrapper">
      <input
        type={type}
        value={value}
        onChange={onChange}
        required
      />
      <label className={value ? "filled" : ""}>{label}</label>
    </div>
  );
};

export default InputField;
