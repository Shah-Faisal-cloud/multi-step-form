import type React from "react";

interface ButtonProps {
  type?: 'submit' | 'button'
  text: string;
  isColoredVariant: boolean;
  className?: string;
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
}

const Button = ({
  type,
  text,
  isColoredVariant,
  className,
  onClick,
}: ButtonProps) => {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`px-4 py-2 lg:px-6 lg:text-lg rounded-md font-medium cursor-pointer transition-all duration-100 ease-in ${isColoredVariant ? "bg-blue-950 text-blue-100 ml-auto hover:opacity-75" : "bg-transparent text-grey hover:text-blue-950"} ${className}`}>
      {text}
    </button>
  );
};

export default Button;
