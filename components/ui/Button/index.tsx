import React, { ReactNode } from "react";
import { LuLoaderCircle } from "react-icons/lu";
interface ButtonProps {
  children: ReactNode;
  type?: "button" | "submit" | "reset" | undefined;
  className?: string;
  loader?: boolean;
  disabled?: boolean;
  style?: any;
  onClick?: () => void;
}
export default function Button({
  children,
  className,
  loader = false,
  onClick,
  type = "button",
  style,
  disabled = false,
}: ButtonProps) {
  return (
    <button
      disabled={disabled}
      type={type}
      style={style}
      onClick={onClick}
      className={`${
        disabled
          ? "bg-gray-500 text-slate-300 cursor-not-allowed"
          : "bg-blue-700 hover:bg-blue-800"
      } flex items-center justify-center gap-2 p-2 text-white rounded-lg my-2  ${className}`}
    >
      {loader ? (
        <div className="flex justify-center items-center">
          <LuLoaderCircle
            size={26}
            className="text-white margin-auto animate-spin text-center"
          />
        </div>
      ) : (
        children
      )}
    </button>
  );
}
