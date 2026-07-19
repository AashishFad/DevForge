const Input = ({
type = "text",
name,
value,
onChange,
placeholder,
}) => {
return ( <input
   type={type}
   name={name}
   value={value}
   onChange={onChange}
   placeholder={placeholder}
   className="
     w-full
     border
     border-gray-300
     dark:border-slate-600
     bg-white
     dark:bg-slate-800
     text-gray-900
     dark:text-white
     placeholder:text-gray-400
     dark:placeholder:text-gray-500
     rounded-lg
     px-4
     py-2
     outline-none
     focus:ring-2
     focus:ring-blue-500
   "
 />
);
};

export default Input;
