import { motion } from "framer-motion";

const Button = ({
children,
onClick,
type = "button",
variant = "primary",
className = "",
}) => {

const variants = {


primary:
  "bg-blue-600 hover:bg-blue-700 text-white",

secondary:
  "bg-gray-200 hover:bg-gray-300 dark:bg-slate-700 dark:hover:bg-slate-600 text-gray-800 dark:text-gray-200",

danger:
  "bg-red-600 hover:bg-red-700 text-white",


};

return (


<motion.button
  whileHover={{
    scale: 1.05,
  }}
  whileTap={{
    scale: 0.95,
  }}
  type={type}
  onClick={onClick}
  className={`
    px-5
    py-2
    rounded-lg
    transition
    font-medium
    ${variants[variant]}
    ${className}
  `}
>
  {children}
</motion.button>


);
};

export default Button;
