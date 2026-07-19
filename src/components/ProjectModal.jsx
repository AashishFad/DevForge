import { useState, useEffect } from "react";

import Modal from "./ui/Modal";
import Button from "./ui/Button";
import Input from "./ui/Input";
import Select from "./ui/Select";

const initialState = {
  name: "",
  technology: "",
  progress: "",
  status: "Planning",
};

const ProjectModal = ({
  isOpen,
  onClose,
  onSubmit,
  editingProject,
}) => {
  const [formData, setFormData] = useState(initialState);

  useEffect(() => {
    if (editingProject) {
      setFormData(editingProject);
    } else {
      setFormData(initialState);
    }
  }, [editingProject]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleClose = () => {
    setFormData(initialState);
    onClose();
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !formData.name.trim() ||
      !formData.technology.trim()
    ) {
      alert("Please fill all fields");
      return;
    }

    onSubmit({
      ...formData,
      id: editingProject?.id ?? Date.now(),
      progress: Number(formData.progress),
    });

    setFormData(initialState);
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title={
        editingProject
          ? "Edit Project"
          : "Add Project"
      }
    >
      <form
        onSubmit={handleSubmit}
        className="space-y-5"
      >
        <Input
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Project Name"
        />

        <Input
          name="technology"
          value={formData.technology}
          onChange={handleChange}
          placeholder="Technology"
        />

        <Input
          type="number"
          name="progress"
          value={formData.progress}
          onChange={handleChange}
          placeholder="Progress"
        />

        <Select
          name="status"
          value={formData.status}
          onChange={handleChange}
          options={[
            "Planning",
            "In Progress",
            "Completed",
          ]}
        />

        <div className="flex justify-end gap-4">
          <Button
            variant="secondary"
            onClick={handleClose}
          >
            Cancel
          </Button>

          <Button type="submit">
            {editingProject
              ? "Update Project"
              : "Add Project"}
          </Button>
        </div>
      </form>
    </Modal>
  );
};

export default ProjectModal;