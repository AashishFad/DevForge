import { motion } from "framer-motion";

const Toast = ({
  message,
  type,
}) => {
  const colors = {
    success: "bg-green-600",
    error: "bg-red-600",
    info: "bg-blue-600",
  };

  return (
    <motion.div
      initial={{
        opacity: 0,
        x: 100,
      }}
      animate={{
        opacity: 1,
        x: 0,
      }}
      exit={{
        opacity: 0,
        x: 100,
      }}
      className={`px-5 py-3 rounded-lg text-white shadow-lg mb-3 ${colors[type]}`}
    >
      {message}
    </motion.div>
  );
};

export default Toast;