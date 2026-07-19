import { useEffect, useState } from "react";

import Modal from "./ui/Modal";
import Input from "./ui/Input";
import Button from "./ui/Button";

const initialState = {
  title: "",
  description: "",
  priority: "Medium",
};

const TaskModal = ({
  isOpen,
  onClose,
  onSubmit,
  editingTask,
}) => {
  const [formData, setFormData] = useState(initialState);

  useEffect(() => {
    if (editingTask) {
      setFormData({
        ...initialState,
        ...editingTask,
      });
    } else {
      setFormData(initialState);
    }
  }, [editingTask, isOpen]);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleClose = () => {
    setFormData(initialState);
    onClose();
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!formData.title.trim()) {
      return;
    }

    onSubmit({
      ...formData,
      title: formData.title.trim(),
      description: formData.description.trim(),
      id: editingTask?.id ?? Date.now(),
      completed: editingTask?.completed ?? false,
    });

    handleClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title={editingTask ? "Edit Task" : "Add Task"}
    >
      <form onSubmit={handleSubmit} className="space-y-5">
        <Input
          name="title"
          value={formData.title}
          onChange={handleChange}
          placeholder="Task title"
        />

        <Input
          name="description"
          value={formData.description}
          onChange={handleChange}
          placeholder="Description"
        />

        <div>
          <label
            htmlFor="priority"
            className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300"
          >
            Priority
          </label>

          <select
            id="priority"
            name="priority"
            value={formData.priority}
            onChange={handleChange}
            className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-gray-900 outline-none focus:border-blue-500 dark:border-slate-600 dark:bg-slate-700 dark:text-white"
          >
            <option value="High">High</option>
            <option value="Medium">Medium</option>
            <option value="Low">Low</option>
          </select>
        </div>

        <div className="flex justify-end gap-4">
          <Button
            type="button"
            variant="secondary"
            onClick={handleClose}
          >
            Cancel
          </Button>

          <Button type="submit">
            {editingTask ? "Update Task" : "Add Task"}
          </Button>
        </div>
      </form>
    </Modal>
  );
};

export default TaskModal;
