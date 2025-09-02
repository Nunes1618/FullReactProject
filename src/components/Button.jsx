function Button(props) {
  return (
    <button
      className="bg-amber-700 text-white p-2 rounded-md cursor-pointer hover:scale-110 duration-250"
      {...props}
    >
      {props.children}
    </button>
  );
}

export default Button;
