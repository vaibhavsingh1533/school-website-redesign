function Button({
  children,
  type = "primary",
}) {
  const styles = {
    primary:
      "bg-[#0F4C81] text-white hover:bg-[#0b3d66]",

    secondary:
      "border border-[#0F4C81] text-[#0F4C81] hover:bg-[#0F4C81] hover:text-white",
  };

  return (
    <button
      className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${styles[type]}`}
    >
      {children}
    </button>
  );
}

export default Button;