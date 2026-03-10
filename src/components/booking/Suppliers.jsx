import React from 'react'
import { Button, Select, Divider, Badge } from '@mantine/core'
import { Plus, Trash2, Upload, FileText, X } from 'lucide-react'

function Suppliers({ form, suppliersArray }) {
    // Add new supplier entry
    const addSupplier = () => {
        const currentSuppliers = [...(form.values.suppliers || [])]
        currentSuppliers.push({
            id: Date.now(), // temporary unique ID
            supplierId: '',
            supplierName: '',
            invoiceNumber: '',
            invoiceAmount: '',
            advanceAmount: '',
            advanceStatus: 'unpaid',
            balanceAmount: '',
            balanceStatus: 'unpaid',
            documents: [], // Simple array for all documents
            notes: '',
        })
        form.setFieldValue('suppliers', currentSuppliers)
    }

    // Update supplier field
    const updateSupplier = (index, field, value) => {
        const currentSuppliers = [...form.values.suppliers]
        
        if (field === 'supplierId') {
            // When supplier is selected, also store the name
            const selectedSupplier = suppliersArray?.find(s => s.value === value)
            currentSuppliers[index].supplierId = value
            currentSuppliers[index].supplierName = selectedSupplier?.label || ''
        } else {
            currentSuppliers[index][field] = value
        }
        
        form.setFieldValue('suppliers', currentSuppliers)
    }

    // Delete supplier
    const deleteSupplier = (index) => {
        const currentSuppliers = [...form.values.suppliers]
        currentSuppliers.splice(index, 1)
        form.setFieldValue('suppliers', currentSuppliers)
    }

    // Handle file upload
    const handleFileUpload = (supplierIndex, e) => {
        const files = Array.from(e.target.files)
        const currentSuppliers = [...form.values.suppliers]
        
        // Add new files to the documents array
        currentSuppliers[supplierIndex].documents = [
            ...(currentSuppliers[supplierIndex].documents || []),
            ...files
        ]
        
        form.setFieldValue('suppliers', currentSuppliers)
        
        // Reset the input
        e.target.value = ''
    }

    // Remove file
    const removeFile = (supplierIndex, fileIndex) => {
        const currentSuppliers = [...form.values.suppliers]
        currentSuppliers[supplierIndex].documents.splice(fileIndex, 1)
        form.setFieldValue('suppliers', currentSuppliers)
    }

    // Get status badge color
    const getStatusColor = (status) => {
        switch(status) {
            case 'paid': return 'green'
            case 'unpaid': return 'red'
            case 'partial': return 'yellow'
            default: return 'gray'
        }
    }

    const paymentStatuses = [
        { value: 'paid', label: 'Paid' },
        { value: 'unpaid', label: 'Unpaid' },
        { value: 'partial', label: 'Partially Paid' },
    ]

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold">Suppliers</h2>
                <Button
                    onClick={addSupplier}
                    className="bg-[#6B4A2B] hover:bg-[#8B6A4B] text-white"
                    leftSection={<Plus size={16} />}
                >
                    Add Supplier
                </Button>
            </div>

            <Divider />

            {/* Suppliers List */}
            <div className="space-y-6">
                {form.values.suppliers?.map((supplier, index) => (
                    <div key={supplier.id || index} className="border border-[#E8DFC9] rounded-lg p-4 bg-white">
                        {/* Supplier Header */}
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="text-md font-semibold text-[#6B4A2B]">
                                Supplier {index + 1}
                            </h3>
                            <Button
                                size="xs"
                                variant="subtle"
                                color="red"
                                onClick={() => deleteSupplier(index)}
                                className="hover:bg-red-50"
                            >
                                <Trash2 size={16} />
                            </Button>
                        </div>

                        {/* Supplier Selection */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                            <div>
                                <label className="block text-sm font-medium mb-1">
                                    Select Supplier <span className="text-red-500">*</span>
                                </label>
                                <Select
                                    placeholder="Choose a supplier"
                                    searchable
                                    data={suppliersArray || []}
                                    value={supplier.supplierId}
                                    onChange={(value) => updateSupplier(index, 'supplierId', value)}
                                    styles={{
                                        input: {
                                            borderColor: '#E8DFC9'
                                        }
                                    }}
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-1">
                                    Invoice Number
                                </label>
                                <input
                                    type="text"
                                    value={supplier.invoiceNumber || ''}
                                    onChange={(e) => updateSupplier(index, 'invoiceNumber', e.target.value)}
                                    placeholder="Enter invoice number"
                                    className="w-full px-3 py-2 rounded-lg border border-[#E8DFC9] focus:outline-none focus:border-[#C69C6D]"
                                />
                            </div>
                        </div>

                        {/* Invoice Amount */}
                        <div className="mb-4">
                            <label className="block text-sm font-medium mb-1">
                                Invoice Amount
                            </label>
                            <input
                                type="number"
                                value={supplier.invoiceAmount || ''}
                                onChange={(e) => updateSupplier(index, 'invoiceAmount', e.target.value)}
                                placeholder="Enter invoice amount"
                                className="w-full px-3 py-2 rounded-lg border border-[#E8DFC9] focus:outline-none focus:border-[#C69C6D]"
                            />
                        </div>

                        {/* Advance Payment */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                            <div>
                                <label className="block text-sm font-medium mb-1">
                                    Advance Amount
                                </label>
                                <input
                                    type="number"
                                    value={supplier.advanceAmount || ''}
                                    onChange={(e) => updateSupplier(index, 'advanceAmount', e.target.value)}
                                    placeholder="Enter advance amount"
                                    className="w-full px-3 py-2 rounded-lg border border-[#E8DFC9] focus:outline-none focus:border-[#C69C6D]"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-1">
                                    Advance Status
                                </label>
                                <Select
                                    placeholder="Select status"
                                    data={paymentStatuses}
                                    value={supplier.advanceStatus}
                                    onChange={(value) => updateSupplier(index, 'advanceStatus', value)}
                                    styles={{
                                        input: {
                                            borderColor: '#E8DFC9'
                                        }
                                    }}
                                />
                            </div>
                            <div className="flex items-center">
                                {supplier.advanceStatus && (
                                    <Badge 
                                        color={getStatusColor(supplier.advanceStatus)}
                                        className="mt-6"
                                    >
                                        {supplier.advanceStatus === 'paid' && '✓ Advance Paid'}
                                        {supplier.advanceStatus === 'unpaid' && '✗ Advance Unpaid'}
                                        {supplier.advanceStatus === 'partial' && '⚠ Partially Paid'}
                                    </Badge>
                                )}
                            </div>
                        </div>

                        {/* Balance Payment */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                            <div>
                                <label className="block text-sm font-medium mb-1">
                                    Balance Amount
                                </label>
                                <input
                                    type="number"
                                    value={supplier.balanceAmount || ''}
                                    onChange={(e) => updateSupplier(index, 'balanceAmount', e.target.value)}
                                    placeholder="Enter balance amount"
                                    className="w-full px-3 py-2 rounded-lg border border-[#E8DFC9] focus:outline-none focus:border-[#C69C6D]"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-1">
                                    Balance Status
                                </label>
                                <Select
                                    placeholder="Select status"
                                    data={paymentStatuses}
                                    value={supplier.balanceStatus}
                                    onChange={(value) => updateSupplier(index, 'balanceStatus', value)}
                                    styles={{
                                        input: {
                                            borderColor: '#E8DFC9'
                                        }
                                    }}
                                />
                            </div>
                            <div className="flex items-center">
                                {supplier.balanceStatus && (
                                    <Badge 
                                        color={getStatusColor(supplier.balanceStatus)}
                                        className="mt-6"
                                    >
                                        {supplier.balanceStatus === 'paid' && '✓ Balance Paid'}
                                        {supplier.balanceStatus === 'unpaid' && '✗ Balance Unpaid'}
                                        {supplier.balanceStatus === 'partial' && '⚠ Partially Paid'}
                                    </Badge>
                                )}
                            </div>
                        </div>

                        {/* Document Upload Section */}
                        <div className="mt-4">
                            <label className="block text-sm font-medium mb-2">
                                Upload Documents
                            </label>
                            <div className="border-2 border-dashed border-[#E8DFC9] rounded-lg p-4">
                                <div className="flex items-center justify-center">
                                    <label className="cursor-pointer">
                                        <div className="flex flex-col items-center">
                                            <Upload size={24} className="text-[#6B4A2B] mb-2" />
                                            <span className="text-sm text-gray-600">
                                                Click to upload or drag and drop
                                            </span>
                                            <span className="text-xs text-gray-400 mt-1">
                                                PDF, Images, DOC (Max 10MB each)
                                            </span>
                                        </div>
                                        <input
                                            type="file"
                                            multiple
                                            className="hidden"
                                            onChange={(e) => handleFileUpload(index, e)}
                                            accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
                                        />
                                    </label>
                                </div>
                            </div>

                            {/* Uploaded Files List */}
                            {supplier.documents && supplier.documents.length > 0 && (
                                <div className="mt-3 space-y-2">
                                    <p className="text-sm font-medium text-gray-700">Uploaded Files:</p>
                                    {supplier.documents.map((file, fileIndex) => (
                                        <div 
                                            key={fileIndex} 
                                            className="flex items-center justify-between bg-gray-50 p-2 rounded"
                                        >
                                            <div className="flex items-center gap-2">
                                                <FileText size={16} className="text-[#6B4A2B]" />
                                                <span className="text-sm text-gray-600">{file.name}</span>
                                                <span className="text-xs text-gray-400">
                                                    ({(file.size / 1024).toFixed(1)} KB)
                                                </span>
                                            </div>
                                            <button
                                                onClick={() => removeFile(index, fileIndex)}
                                                className="text-red-500 hover:text-red-700"
                                            >
                                                <X size={16} />
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* Notes */}
                        <div className="mt-4">
                            <label className="block text-sm font-medium mb-1">
                                Notes
                            </label>
                            <textarea
                                value={supplier.notes || ''}
                                onChange={(e) => updateSupplier(index, 'notes', e.target.value)}
                                placeholder="Additional notes about this supplier..."
                                rows="2"
                                className="w-full px-3 py-2 rounded-lg border border-[#E8DFC9] focus:outline-none focus:border-[#C69C6D]"
                            />
                        </div>
                    </div>
                ))}
            </div>

            {(!form.values.suppliers || form.values.suppliers.length === 0) && (
                <div className="text-center text-gray-500 py-12 bg-gray-50 rounded-lg">
                    <FileText size={48} className="mx-auto mb-3 text-gray-400" />
                    <p>No suppliers added yet. Click "Add Supplier" to get started.</p>
                </div>
            )}
        </div>
    )
}

export default Suppliers