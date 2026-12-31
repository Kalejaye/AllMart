const Button = ({
  label,
  children,
  className = "rounded-full px-6 py-2",
  ...props
}) => {
  return (
    <button className={className} {...props}>
      {children ?? label}
    </button>
  );
};
export default Button;
