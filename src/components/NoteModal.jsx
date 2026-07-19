import { useEffect, useState } from "react";

import Modal from "./ui/Modal";
import Input from "./ui/Input";
import Button from "./ui/Button";
import Select from "./ui/Select";

const initialState = {
  title: "",
  content: "",
  category: "General",
};

const NoteModal = ({
  isOpen,
  onClose,
  onSubmit,
  editingNote,
}) => {
  const [formData, setFormData] =
    useState(initialState);

  useEffect(() => {
    if (editingNote) {
      setFormData({
        title: editingNote.title,
        content: editingNote.content,
        category: editingNote.category,
      });
    } else {
      setFormData(initialState);
    }
  }, [editingNote]);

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
      !formData.title.trim() ||
      !formData.content.trim()
    ) {
      alert("Please fill all fields");
      return;
    }

    onSubmit({
      ...formData,
      id: editingNote?.id ?? Date.now(),
      pinned:
        editingNote?.pinned ?? false,
    });

    handleClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title={
        editingNote
          ? "Edit Note"
          : "Add Note"
      }
    >
      <form
        onSubmit={handleSubmit}
        className="space-y-5"
      >
        <Input
          name="title"
          value={formData.title}
          onChange={handleChange}
          placeholder="Note Title"
        />

        <textarea
          name="content"
          value={formData.content}
          onChange={handleChange}
          placeholder="Write your note..."
          rows="6"
          className="w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
        />

        <Select
          name="category"
          value={formData.category}
          onChange={handleChange}
          options={[
            "General",
            "React",
            "JavaScript",
            "Ideas",
            "Learning",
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
            {editingNote
              ? "Update Note"
              : "Add Note"}
          </Button>
        </div>
      </form>
    </Modal>
  );
};

export default NoteModal;