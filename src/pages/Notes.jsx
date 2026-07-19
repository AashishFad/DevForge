import { useState } from "react";

import { useApp } from "../context/AppContext";
import { useNotifications } from "../context/NotificationContext";

import NoteCard from "../components/NoteCard";
import NoteModal from "../components/NoteModal";

const Notes = () => {
  const {
    notes,
    addNote,
    updateNote,
    deleteNote,
  } = useApp();

  const {
    addNotification,
  } = useNotifications();

  const [
    isModalOpen,
    setIsModalOpen,
  ] = useState(false);

  const [
    editingNote,
    setEditingNote,
  ] = useState(null);

  const handleAddNote = () => {
    setEditingNote(null);
    setIsModalOpen(true);
  };

  const handleEditNote = (
    note
  ) => {
    setEditingNote(note);
    setIsModalOpen(true);
  };

  const handleSubmit = (note) => {
    if (editingNote) {
      updateNote(note);

      addNotification({
        title: "Note Updated",
        message: `${note.title} was updated successfully.`,
        type: "info",
      });
    } else {
      addNote(note);

      addNotification({
        title: "Note Created",
        message: `${note.title} was added successfully.`,
        type: "success",
      });
    }

    setIsModalOpen(false);
    setEditingNote(null);
  };

  const handleDelete = (id) => {
    const note = notes.find(
      (note) => note.id === id
    );

    deleteNote(id);

    addNotification({
      title: "Note Deleted",
      message: `${note?.title} was deleted.`,
      type: "warning",
    });
  };

  return (
    <div>

      {/* Header */}

      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">

        <div>

          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Notes
          </h1>

          <p className="text-gray-500 dark:text-gray-400 mt-2">
            Store and manage your important notes.
          </p>

        </div>

        <button
          onClick={handleAddNote}
          className="w-full sm:w-auto bg-blue-600 text-white px-5 py-3 rounded-lg hover:bg-blue-700 transition"
        >
          Add Note
        </button>

      </div>

      {/* Notes */}

      {notes.length === 0 ? (

        <div className="bg-white dark:bg-slate-800 rounded-xl shadow p-10 text-center transition-colors">

          <p className="text-gray-500 dark:text-gray-400">
            No notes found.
          </p>

        </div>

      ) : (

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">

          {notes.map(
            (note) => (

              <NoteCard
                key={note.id}
                note={note}
                onEdit={handleEditNote}
                onDelete={handleDelete}
              />

            )
          )}

        </div>

      )}

      {/* Modal */}

      <NoteModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditingNote(null);
        }}
        onSubmit={handleSubmit}
        editingNote={editingNote}
      />

    </div>
  );
};

export default Notes;