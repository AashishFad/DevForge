import Modal from "./Modal";
import Button from "./Button";

const ConfirmModal = ({
isOpen,
onClose,
onConfirm,
title,
message,
}) => {
return ( <Modal
   isOpen={isOpen}
   onClose={onClose}
   title={title}
   maxWidth="max-w-md"
 >

```
  <p className="text-gray-600 dark:text-gray-300 mb-6">
    {message}
  </p>

  <div className="flex justify-end gap-3">

    <Button
      variant="secondary"
      onClick={onClose}
    >
      Cancel
    </Button>

    <Button
      variant="danger"
      onClick={onConfirm}
    >
      Delete
    </Button>

  </div>

</Modal>


);
};

export default ConfirmModal;
