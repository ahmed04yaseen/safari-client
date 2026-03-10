import React, { useState } from "react";
import { Plus, Pencil, Trash2, X } from "lucide-react";

import {
  useCreateUser,
  useUpdateUser,
  useDeleteUser,
} from "../mutations/Common";
import { useGetUsers } from "../queries/Common";

function Users() {
  const { data: users = {}, refetch, isLoading } = useGetUsers();

  const [modalOpen, setModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState(null);

  const [confirmOpen, setConfirmOpen] = useState(false);
  const [userToDelete, setUserToDelete] = useState(null);

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    isActive: true,
  });
  const [query, setQuery] = useState("");

  /* =========================
     CREATE
  ========================= */
  const { mutate: createUser, isPending: creating } = useCreateUser({
    onSuccess: () => {
      refetch();
      closeModal();
    },
  });

  /* =========================
     UPDATE
  ========================= */
  const { mutate: updateUser, isPending: updating } = useUpdateUser({
    onSuccess: () => {
      refetch();
      closeModal();
    },
  });

  /* =========================
     DELETE
  ========================= */
  const { mutate: deleteUser } = useDeleteUser({
    onSuccess: () => {
      refetch();
      setConfirmOpen(false);
    },
  });

  const openCreateModal = () => {
    setEditingUser(null);
    setForm({
      name: "",
      email: "",
      password: "",
      isActive: true,
    });
    setModalOpen(true);
  };

  const openEditModal = (user) => {
    setEditingUser(user);
    setForm({
      name: user.name || "",
      email: user.email || "",
      password: "", // Don't populate password for security
      isActive: user.isActive ?? true,
    });
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setEditingUser(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name) return alert("Name is required");
    if (!form.email) return alert("Email is required");
    if (!editingUser && !form.password) return alert("Password is required");

    if (editingUser) {
      // Only send password if it was changed
      const updateData = { ...form };
      if (!updateData.password) delete updateData.password;
      
      updateUser({
        id: editingUser._id,
        data: updateData,
      });
    } else {
      createUser(form);
    }
  };

  const handleDelete = (user) => {
    setUserToDelete(user);
    setConfirmOpen(true);
  };

  const confirmDelete = () => {
    if (!userToDelete) return;

    deleteUser({
      id: userToDelete._id,
      data: {},
    });
  };

  const cancelDelete = () => {
    setConfirmOpen(false);
    setUserToDelete(null);
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setForm({
      ...form,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const toggleActive = (user) => {
    updateUser({
      id: user._id,
      data: { isActive: !user.isActive },
    });
  };

  return (
    <div>

      {/* HEADER */}
      <div className="flex justify-between items-center mb-6">

        <div>
          <h1 className="text-2xl font-semibold text-[#2D2D2D]">
            Users
          </h1>
          <p className="text-gray-500 text-sm">
            Manage system users and their access
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="relative">
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by name or email"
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
            Add User
          </button>
        </div>

      </div>


      {/* TABLE */}
      <div className="bg-white rounded-xl shadow-sm border border-[#E8DFC9] overflow-hidden">

        {isLoading ? (
          <div className="p-6 text-center text-gray-500">
            Loading users...
          </div>
        ) : (
          <table className="w-full">

            <thead className="bg-[#F8F5F0]">
                <tr className="text-left text-sm text-gray-600">
                  <th className="p-4">Name</th>
                  <th>Email</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
            </thead>

            <tbody>

              {
                (users?.data || [])
                  .filter((u) => {
                    if (!query) return true;
                    return (
                      (u.name || "").toLowerCase().includes(query.toLowerCase()) ||
                      (u.email || "").toLowerCase().includes(query.toLowerCase())
                    );
                  })
                  .map((user) => (
                <tr
                  key={user._id}
                  className="border-t hover:bg-[#F8F5F0]"
                >
                  <td className="p-4 font-medium">
                    {user.name}
                  </td>

                  <td className="text-gray-600">
                    {user.email}
                  </td>

                  <td>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        className="sr-only peer"
                        checked={user.isActive}
                        onChange={() => toggleActive(user)}
                      />
                      <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#C69C6D]"></div>
                      <span className="ms-3 text-sm font-medium text-gray-700">
                        {user.isActive ? 'Active' : 'Inactive'}
                      </span>
                    </label>
                  </td>

                  <td>
                    <div className="flex gap-3">

                      <button
                        onClick={() => openEditModal(user)}
                        className="text-blue-600 hover:text-blue-800"
                      >
                        <Pencil size={18} />
                      </button>

                      <button
                        onClick={() => handleDelete(user)}
                        className="text-red-600 hover:text-red-800"
                      >
                        <Trash2 size={18} />
                      </button>

                    </div>
                  </td>

                </tr>
              ))}

              
              {((users?.data || []).filter((u) => {
                if (!query) return true;
                return (
                  (u.name || "").toLowerCase().includes(query.toLowerCase()) ||
                  (u.email || "").toLowerCase().includes(query.toLowerCase())
                );
              })).length === 0 && (
                <tr>
                  <td colSpan="4" className="p-6 text-center text-gray-400">
                    No users found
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
                {editingUser ? "Update User" : "Create User"}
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

              <div>
                <label className="text-sm text-gray-600">
                  Email *
                </label>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  className="w-full border border-[#E8DFC9] rounded-lg px-3 py-2 focus:outline-none focus:border-[#C69C6D]"
                />
              </div>

              <div>
                <label className="text-sm text-gray-600">
                  {editingUser ? "New Password (leave blank to keep current)" : "Password *"}
                </label>
                <input
                  type="password"
                  name="password"
                  value={form.password}
                  onChange={handleChange}
                  className="w-full border border-[#E8DFC9] rounded-lg px-3 py-2 focus:outline-none focus:border-[#C69C6D]"
                />
              </div>

              <div className="flex items-center">
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    name="isActive"
                    className="sr-only peer"
                    checked={form.isActive}
                    onChange={handleChange}
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#C69C6D]"></div>
                  <span className="ms-3 text-sm font-medium text-gray-700">
                    Active
                  </span>
                </label>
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
                  type="submit"
                  disabled={creating || updating}
                  className="bg-[#C69C6D] text-white px-4 py-2 rounded-lg hover:bg-[#b5895c] disabled:opacity-50"
                >
                  {creating || updating ? "Saving..." : (editingUser ? "Update" : "Create")}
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
                  Delete user
                  <span className="font-medium">
                    {" "}{userToDelete?.name}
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

export default Users;