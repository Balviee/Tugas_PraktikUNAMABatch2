function CustomButton({ children, className = "", ...rest }) {
  return (
    <button className={`custom-button ${className}`} {...rest}>
      {children}
    </button>
  );
}

export default CustomButton;
