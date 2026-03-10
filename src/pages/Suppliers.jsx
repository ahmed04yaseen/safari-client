import React, { useState } from "react";
import { Plus, Pencil, Trash2, X } from "lucide-react";

import { useCreateSupplier, useDeleteSupplier, useUpdateSupplier } from "../mutations/Common";
import { useGetSuppliers } from "../queries/Common";

// import these yourself
// import { useUpdateSupplier, useDeleteSupplier } from "../mutations/Common";

const supplierTypes = ["Lodges", "Flight", "Safari", "Other"];

function Suppliers() {
  const { data: suppliers = [], refetch, isLoading } = useGetSuppliers();

  const [modalOpen, setModalOpen] = useState(false);
  const [editingSupplier, setEditingSupplier] = useState(null);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [supplierToDelete, setSupplierToDelete] = useState(null);
  const [query, setQuery] = useState("");

  const [form, setForm] = useState({
    name: "",
    type: "Lodges",
    address: "",
    contactEmail: "",
    contactPhone: "",
  });

  // CREATE
  const { mutate: createSupplier, isPending: creating } = useCreateSupplier({
    onSuccess: () => {
      refetch();
      closeModal();
    },
  });

  // UPDATE (you import)
  const { mutate: updateSupplier, isPending: updating } =
    useUpdateSupplier?.({
      onSuccess: () => {
        refetch();
        closeModal();
      },
    }) || {};

  // DELETE (you import)
  const { mutate: deleteSupplier } =
    useDeleteSupplier?.({
      onSuccess: () => refetch(),
    }) || {};

  const openCreateModal = () => {
    setEditingSupplier(null);
    setForm({
      name: "",
      type: "Lodges",
      address: "",
      contactEmail: "",
      contactPhone: "",
    });
    setModalOpen(true);
  };

  const openEditModal = (supplier) => {
    setEditingSupplier(supplier);
    setForm({
      name: supplier.name || "",
      type: supplier.type || "Lodges",
      address: supplier.address || "",
      contactEmail: supplier.contactEmail || "",
      contactPhone: supplier.contactPhone || "",
    });
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setEditingSupplier(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name) return alert("Supplier name required");

    if (editingSupplier) {
      updateSupplier({
        id: editingSupplier._id,
        data: form,
      });
    } else {
      createSupplier(form);
    }
  };

  const handleDelete = (supplier) => {
    setSupplierToDelete(supplier);
    setConfirmOpen(true);
  };

  const confirmDelete = () => {
    if (!supplierToDelete) return;
    deleteSupplier({ id: supplierToDelete._id, data: {} });
    setConfirmOpen(false);
    setSupplierToDelete(null);
  };

  const cancelDelete = () => {
    setConfirmOpen(false);
    setSupplierToDelete(null);
  };

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  return (
    <div>

      {/* HEADER */}
      <div className="flex justify-between items-center mb-6">

        <div>
          <h1 className="text-2xl font-semibold text-[#2D2D2D]">
            Suppliers
          </h1>

          <p className="text-gray-500 text-sm">
            Manage your suppliers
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
            Add Supplier
          </button>
        </div>

      </div>



      {/* TABLE */}
      <div className="bg-white rounded-xl shadow-sm border border-[#E8DFC9] overflow-hidden">

        {isLoading ? (
          <div className="p-6 text-center text-gray-500">
            Loading suppliers...
          </div>
        ) : (
          <table className="w-full">

            <thead className="bg-[#F8F5F0]">
              <tr className="text-left text-sm text-gray-600">
                <th className="p-4">Name</th>
                <th>Type</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>

              {
                (suppliers?.data || [])
                  .filter((s) => {
                    if (!query) return true;
                    const q = query.toLowerCase();
                    return (
                      (s.name || "").toLowerCase().includes(q) ||
                      (s.contactEmail || "").toLowerCase().includes(q)
                    );
                  })
                  .map((supplier) => (
                <tr
                  key={supplier._id}
                  className="border-t hover:bg-[#F8F5F0]"
                >
                  <td className="p-4 font-medium">
                    {supplier.name}
                  </td>

                  <td>{supplier.type}</td>

                  <td>{supplier.contactEmail || "-"}</td>

                  <td>{supplier.contactPhone || "-"}</td>

                  <td>
                    <div className="flex gap-3">

                      <button
                        onClick={() => openEditModal(supplier)}
                        className="text-blue-600 hover:text-blue-800"
                      >
                        <Pencil size={18} />
                      </button>

                      <button
                        onClick={() => handleDelete(supplier)}
                        className="text-red-600 hover:text-red-800"
                      >
                        <Trash2 size={18} />
                      </button>

                    </div>
                  </td>

                </tr>
              ))} 

              {((suppliers?.data || []).filter((s) => {
                if (!query) return true;
                const q = query.toLowerCase();
                return (
                  (s.name || "").toLowerCase().includes(q) ||
                  (s.contactEmail || "").toLowerCase().includes(q)
                );
              })).length === 0 && (
                <tr>
                  <td colSpan="5" className="p-6 text-center text-gray-400">
                    No suppliers found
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
                {editingSupplier ? "Update Supplier" : "Create Supplier"}
              </h2>

              <button onClick={closeModal}>
                <X />
              </button>

            </div>


            {/* FORM */}
            <form onSubmit={handleSubmit} className="p-4 space-y-4">

              {/* NAME */}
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


              {/* TYPE */}
              <div>
                <label className="text-sm text-gray-600">
                  Type *
                </label>

                <select
                  name="type"
                  value={form.type}
                  onChange={handleChange}
                  className="w-full border border-[#E8DFC9] rounded-lg px-3 py-2 focus:outline-none focus:border-[#C69C6D]"
                >
                  {supplierTypes.map((type) => (
                    <option key={type}>{type}</option>
                  ))}
                </select>
              </div>


              {/* EMAIL */}
              <div>
                <label className="text-sm text-gray-600">
                  Email
                </label>

                <input
                  name="contactEmail"
                  value={form.contactEmail}
                  onChange={handleChange}
                  className="w-full border border-[#E8DFC9] rounded-lg px-3 py-2 focus:outline-none focus:border-[#C69C6D]"
                />
              </div>


              {/* PHONE */}
              <div>
                <label className="text-sm text-gray-600">
                  Phone
                </label>

                <input
                  name="contactPhone"
                  value={form.contactPhone}
                  onChange={handleChange}
                  className="w-full border border-[#E8DFC9] rounded-lg px-3 py-2 focus:outline-none focus:border-[#C69C6D]"
                />
              </div>


              {/* ADDRESS */}
              <div>
                <label className="text-sm text-gray-600">
                  Address
                </label>

                <textarea
                  name="address"
                  value={form.address}
                  onChange={handleChange}
                  className="w-full border border-[#E8DFC9] rounded-lg px-3 py-2 focus:outline-none focus:border-[#C69C6D]"
                />
              </div>


              {/* BUTTONS */}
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
                  {editingSupplier ? "Update" : "Create"}
                </button>

              </div>

            </form>

          </div>

        </div>
      )}

      {/* DELETE CONFIRMATION MODAL */}
      {confirmOpen && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white w-full max-w-md rounded-xl shadow-lg p-6">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-lg font-semibold">Confirm delete</h3>
                <p className="text-sm text-gray-600 mt-1">
                  Are you sure you want to delete
                  <span className="font-medium"> {supplierToDelete?.name}</span>?
                </p>
              </div>
              <button onClick={cancelDelete} className="text-gray-400 hover:text-gray-600">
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

export default Suppliers;