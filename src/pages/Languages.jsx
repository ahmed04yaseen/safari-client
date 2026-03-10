import React, { useState } from "react";
import { Plus, Pencil, Trash2, X } from "lucide-react";

import {
  useCreateLanguage,
  useUpdateLanguage,
  useDeleteLanguage,
} from "../mutations/Common";
import { useGetLanguages } from "../queries/Common";

function Languages() {
  const { data: languages = {}, refetch, isLoading } = useGetLanguages();

  const [modalOpen, setModalOpen] = useState(false);
  const [editingLanguage, setEditingLanguage] = useState(null);

  const [confirmOpen, setConfirmOpen] = useState(false);
  const [languageToDelete, setLanguageToDelete] = useState(null);

  const [form, setForm] = useState({
    name: "",
    isDeleted: false,
  });
  const [query, setQuery] = useState("");

  /* =========================
     CREATE
  ========================= */
  const { mutate: createLanguage, isPending: creating } =
    useCreateLanguage({
      onSuccess: () => {
        refetch();
        closeModal();
      },
    });

  /* =========================
     UPDATE
  ========================= */
  const { mutate: updateLanguage, isPending: updating } =
    useUpdateLanguage({
      onSuccess: () => {
        refetch();
        closeModal();
      },
    });

  /* =========================
     DELETE
  ========================= */
  const { mutate: deleteLanguage } =
    useDeleteLanguage({
      onSuccess: () => {
        refetch();
        setConfirmOpen(false);
      },
    });

  const openCreateModal = () => {
    setEditingLanguage(null);
    setForm({
      name: "",
      isDeleted: false,
    });
    setModalOpen(true);
  };

  const openEditModal = (language) => {
    setEditingLanguage(language);
    setForm({
      name: language.name || "",
      isDeleted: language.isDeleted ?? false,
    });
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setEditingLanguage(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name) return alert("Name is required");

    if (editingLanguage) {
      updateLanguage({
        id: editingLanguage._id,
        data: form,
      });
    } else {
      createLanguage(form);
    }
  };

  const handleDelete = (language) => {
    setLanguageToDelete(language);
    setConfirmOpen(true);
  };

  const confirmDelete = () => {
    if (!languageToDelete) return;

    deleteLanguage({
      id: languageToDelete._id,
      data: {},
    });
  };

  const cancelDelete = () => {
    setConfirmOpen(false);
    setLanguageToDelete(null);
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setForm({
      ...form,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  return (
    <div>

      {/* HEADER */}
      <div className="flex justify-between items-center mb-6">

        <div>
          <h1 className="text-2xl font-semibold text-[#2D2D2D]">
            Languages
          </h1>
          <p className="text-gray-500 text-sm">
            Manage available languages
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="relative">
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by name"
              className="px-3 py-2 rounded-lg border border-[#E8DFC9] w-64 focus:outline-none focus:border-[#C69C6D]"
            />
            {query && (
              <button
                onClick={() => setQuery("")}
                className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                aria-label="Clear search"
              >
                <X size={14} />
              </button>
            )}
          </div>

          <button
            onClick={openCreateModal}
            className="flex items-center gap-2 bg-[#C69C6D] text-white px-4 py-2 rounded-lg hover:bg-[#b5895c]"
          >
            <Plus size={18} />
            Add Language
          </button>
        </div>

      </div>


      {/* TABLE */}
      <div className="bg-white rounded-xl shadow-sm border border-[#E8DFC9] overflow-hidden">

        {isLoading ? (
          <div className="p-6 text-center text-gray-500">
            Loading languages...
          </div>
        ) : (
          <table className="w-full">

            <thead className="bg-[#F8F5F0]">
                <tr className="text-left text-sm text-gray-600">
                  <th className="p-4">Name</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
            </thead>

            <tbody>

              {
                (languages?.data || [])
                  .filter((l) => {
                    if (!query) return true;
                    return (l.name || "").toLowerCase().includes(query.toLowerCase());
                  })
                  .map((language) => (
                <tr
                  key={language._id}
                  className="border-t hover:bg-[#F8F5F0]"
                >
                  <td className="p-4 font-medium">
                    {language.name}
                  </td>

                  <td>
                    {language.isDeleted ? (
                      <span className="text-red-600 text-sm font-medium">
                        Deleted
                      </span>
                    ) : (
                      <span className="text-green-600 text-sm font-medium">
                        Active
                      </span>
                    )}
                  </td>

                  <td>
                    <div className="flex gap-3">

                      <button
                        onClick={() => openEditModal(language)}
                        className="text-blue-600 hover:text-blue-800"
                      >
                        <Pencil size={18} />
                      </button>

                      <button
                        onClick={() => handleDelete(language)}
                        className="text-red-600 hover:text-red-800"
                      >
                        <Trash2 size={18} />
                      </button>

                    </div>
                  </td>

                </tr>
              ))}

              
              {((languages?.data || []).filter((l) => {
                if (!query) return true;
                return (l.name || "").toLowerCase().includes(query.toLowerCase());
              })).length === 0 && (
                <tr>
                  <td colSpan="3" className="p-6 text-center text-gray-400">
                    No languages found
                  </td>
                </tr>
              )}

            </tbody>

          </table>
        )}

      </div>


      {/* MODAL */}
      {modalOpen && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">

          <div className="bg-white w-full max-w-lg rounded-xl shadow-lg">

            {/* HEADER */}
            <div className="flex justify-between items-center p-4 border-b">
              <h2 className="font-semibold text-lg">
                {editingLanguage ? "Update Language" : "Create Language"}
              </h2>
              <button onClick={closeModal}>
                <X />
              </button>
            </div>

            {/* FORM */}
            <form onSubmit={handleSubmit} className="p-4 space-y-4">

              <div>
                <label className="text-sm text-gray-600">
                  Name *
                </label>
                <input
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  className="w-full border border-[#E8DFC9] rounded-lg px-3 py-2 focus:outline-none focus:border-[#C69C6D]"
                />
              </div>

             

              <div className="flex justify-end gap-3 pt-3">

                <button
                  type="button"
                  onClick={closeModal}
                  className="px-4 py-2 border rounded-lg"
                >
                  Cancel
                </button>

                <button
                  disabled={creating || updating}
                  className="bg-[#C69C6D] text-white px-4 py-2 rounded-lg hover:bg-[#b5895c]"
                >
                  {editingLanguage ? "Update" : "Create"}
                </button>

              </div>

            </form>

          </div>

        </div>
      )}


      {/* DELETE CONFIRM MODAL */}
      {confirmOpen && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">

          <div className="bg-white w-full max-w-md rounded-xl shadow-lg p-6">

            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-lg font-semibold">
                  Confirm delete
                </h3>
                <p className="text-sm text-gray-600 mt-1">
                  Delete
                  <span className="font-medium">
                    {" "}{languageToDelete?.name}
                  </span>?
                </p>
              </div>

              <button
                onClick={cancelDelete}
                className="text-gray-400 hover:text-gray-600"
              >
                <X />
              </button>
            </div>

            <div className="mt-6 flex justify-end gap-3">

              <button
                onClick={cancelDelete}
                className="px-4 py-2 border rounded-lg"
              >
                Cancel
              </button>

              <button
                onClick={confirmDelete}
                className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
              >
                Delete
              </button>

            </div>

          </div>

        </div>
      )}

    </div>
  );
}

export default Languages;