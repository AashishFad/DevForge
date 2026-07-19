const Select = ({
value,
onChange,
options,
name,
}) => {
return ( <select
   name={name}
   value={value}
   onChange={onChange}
   className="
     w-full
     border
     border-gray-300
     dark:border-slate-600
     bg-white
     dark:bg-slate-800
     text-gray-900
     dark:text-white
     rounded-lg
     px-4
     py-2
     outline-none
     focus:ring-2
     focus:ring-blue-500
   "
 >

```
  {options.map((option) => (

    <option
      key={option}
      value={option}
    >
      {option}
    </option>

  ))}

</select>


);
};

export default Select;
