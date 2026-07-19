import {
motion,
AnimatePresence,
} from "framer-motion";

const Modal = ({
isOpen,
title,
children,
onClose,
maxWidth = "max-w-lg",
}) => {
return ( <AnimatePresence>

```
  {isOpen && (

    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4">

      <motion.div
        initial={{
          opacity: 0,
          scale: 0.8,
        }}
        animate={{
          opacity: 1,
          scale: 1,
        }}
        exit={{
          opacity: 0,
          scale: 0.8,
        }}
        transition={{
          duration: 0.25,
        }}
        className={`bg-white dark:bg-slate-900 rounded-xl shadow-xl w-full ${maxWidth} transition-colors`}
      >

        <div className="flex items-center justify-between border-b border-gray-200 dark:border-slate-700 px-6 py-4">

          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
            {title}
          </h2>

          <button
            onClick={onClose}
            className="text-2xl text-gray-500 dark:text-gray-400 hover:text-red-500 transition"
          >
            ×
          </button>

        </div>

        <div className="p-6">

          {children}

        </div>

      </motion.div>

    </div>

  )}

</AnimatePresence>


);
};

export default Modal;
