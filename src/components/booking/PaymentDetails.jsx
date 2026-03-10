import React, { useMemo } from 'react'
import { Divider, Badge } from '@mantine/core'
import { TrendingUp, TrendingDown, DollarSign, Users, FileText, IndianRupee } from 'lucide-react'

function PaymentDetails({ form }) {
    // Calculate total supplier cost from all suppliers
    const totalSupplierCost = useMemo(() => {
        if (!form.values.suppliers || form.values.suppliers.length === 0) return 0
        
        return form.values.suppliers.reduce((total, supplier) => {
            const invoiceAmount = parseFloat(supplier.invoiceAmount) || 0
            return total + invoiceAmount
        }, 0)
    }, [form.values.suppliers])

    // Get trip cost from form input
    const tripCost = parseFloat(form.values.tripCost) || 0

    // Get advance paid from form input
    const advancePaid = parseFloat(form.values.advancePaid) || 0

    // Calculate balance remaining
    const balanceRemaining = useMemo(() => {
        return Math.max(0, tripCost - advancePaid)
    }, [tripCost, advancePaid])

    // Calculate profit/loss
    const profit = useMemo(() => {
        return tripCost - totalSupplierCost
    }, [tripCost, totalSupplierCost])

    // Calculate margin percentage
    const marginPercentage = useMemo(() => {
        if (tripCost === 0) return 0
        return ((profit / tripCost) * 100).toFixed(1)
    }, [profit, tripCost])

    return (
        <div className="space-y-6">
            <h2 className="text-xl font-semibold mb-4">Payment Details</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* LHS - Client Section */}
                <div className="bg-white border border-[#E8DFC9] rounded-lg p-6">
                    <div className="flex items-center gap-2 mb-4">
                        <Users size={20} className="text-[#6B4A2B]" />
                        <h3 className="text-lg font-semibold">Client Payment Summary</h3>
                    </div>
                    
                    <Divider className="mb-4" />
                    
                    <div className="space-y-4">
                        {/* Total Trip Cost - Manual Input */}
                        <div>
                            <label className="block text-sm font-medium mb-1">
                                Total Trip Cost <span className="text-red-500">*</span>
                            </label>
                            <div className="relative">
                                <span className="absolute left-3 top-2 text-gray-500">₹</span>
                                <input
                                    type="number"
                                    value={form.values.tripCost || ''}
                                    onChange={(e) => form.setFieldValue('tripCost', e.target.value)}
                                    placeholder="Enter total trip cost"
                                    className="w-full pl-8 pr-3 py-2 rounded-lg border border-[#E8DFC9] focus:outline-none focus:border-[#C69C6D]"
                                />
                            </div>
                        </div>
                        
                        {/* Advance Paid */}
                        <div>
                            <label className="block text-sm font-medium mb-1">
                                Advance Paid by Client
                            </label>
                            <div className="relative">
                                <span className="absolute left-3 top-2 text-gray-500">₹</span>
                                <input
                                    type="number"
                                    value={form.values.advancePaid || ''}
                                    onChange={(e) => form.setFieldValue('advancePaid', e.target.value)}
                                    placeholder="Enter advance amount"
                                    className="w-full pl-8 pr-3 py-2 rounded-lg border border-[#E8DFC9] focus:outline-none focus:border-[#C69C6D]"
                                />
                            </div>
                        </div>
                        
                        {/* Balance Remaining */}
                        <div className="flex justify-between items-center py-3 bg-gray-50 rounded-lg px-3">
                            <span className="font-medium text-gray-700">Balance Remaining</span>
                            <span className={`text-xl font-bold ${balanceRemaining > 0 ? 'text-orange-600' : 'text-green-600'}`}>
                                ₹{balanceRemaining.toLocaleString()}
                            </span>
                        </div>
                        
                        {/* Payment Status Badge */}
                        <div className="flex justify-end">
                            {balanceRemaining === 0 && tripCost > 0 ? (
                                <Badge color="green" size="lg">Fully Paid</Badge>
                            ) : advancePaid > 0 ? (
                                <Badge color="yellow" size="lg">Partially Paid</Badge>
                            ) : tripCost > 0 ? (
                                <Badge color="red" size="lg">No Payment Received</Badge>
                            ) : null}
                        </div>
                    </div>
                    
                    {/* Client Payment Notes */}
                    <div className="mt-6">
                        <label className="block text-sm font-medium mb-1">Payment Notes</label>
                        <textarea
                            value={form.values.clientPaymentNotes || ''}
                            onChange={(e) => form.setFieldValue('clientPaymentNotes', e.target.value)}
                            placeholder="Add notes about client payments..."
                            rows="3"
                            className="w-full px-3 py-2 rounded-lg border border-[#E8DFC9] focus:outline-none focus:border-[#C69C6D]"
                        />
                    </div>
                </div>
                
                {/* RHS - Internal Section */}
                <div className="bg-white border border-[#E8DFC9] rounded-lg p-6">
                    <div className="flex items-center gap-2 mb-4">
                        <IndianRupee size={20} className="text-[#6B4A2B]" />
                        <h3 className="text-lg font-semibold">Internal Financial Summary</h3>
                    </div>
                    
                    <Divider className="mb-4" />
                    
                    <div className="space-y-4">
                        {/* Supplier Cost */}
                        <div className="flex justify-between items-center py-2">
                            <span className="text-gray-600">Total Supplier Cost</span>
                            <span className="text-lg font-semibold text-gray-800">
                                ₹{totalSupplierCost.toLocaleString()}
                            </span>
                        </div>
                        
                        {/* Trip Cost (read-only display) */}
                        <div className="flex justify-between items-center py-2">
                            <span className="text-gray-600">Trip Cost (Client)</span>
                            <span className="text-lg font-semibold text-gray-800">
                                ₹{tripCost.toLocaleString()}
                            </span>
                        </div>
                        
                        <Divider className="my-2" />
                        
                        {/* Profit/Loss */}
                        <div className="flex justify-between items-center py-3 bg-gray-50 rounded-lg px-3">
                            <div className="flex items-center gap-2">
                                {profit > 0 ? (
                                    <TrendingUp size={20} className="text-green-600" />
                                ) : profit < 0 ? (
                                    <TrendingDown size={20} className="text-red-600" />
                                ) : null}
                                <span className="font-medium text-gray-700">Profit / Loss</span>
                            </div>
                            <span className={`text-xl font-bold ₹{
                                profit > 0 ? 'text-green-600' : profit < 0 ? 'text-red-600' : 'text-gray-600'
                            }`}>
                                ₹{Math.abs(profit).toLocaleString()}
                                {profit < 0 && <span className="text-sm ml-1">(loss)</span>}
                            </span>
                        </div>
                        
                        {/* Margin */}
                        <div className="flex justify-between items-center py-2">
                            <span className="text-gray-600">Margin</span>
                            <div className="text-right">
                                <span className={`text-lg font-semibold ${
                                    marginPercentage > 0 ? 'text-green-600' : marginPercentage < 0 ? 'text-red-600' : 'text-gray-600'
                                }`}>
                                    {marginPercentage}%
                                </span>
                            </div>
                        </div>
                    </div>
                    
                    {/* Detailed Supplier Breakdown */}
                    {form.values.suppliers && form.values.suppliers.length > 0 && (
                        <div className="mt-6">
                            <div className="flex items-center gap-2 mb-3">
                                <FileText size={16} className="text-gray-500" />
                                <h4 className="text-sm font-medium text-gray-700">Supplier Breakdown</h4>
                            </div>
                            <div className="space-y-2 max-h-40 overflow-y-auto">
                                {form.values.suppliers.map((supplier, index) => (
                                    <div key={index} className="flex justify-between items-center text-sm bg-gray-50 p-2 rounded">
                                        <span className="text-gray-600">{supplier.supplierName || `Supplier ${index + 1}`}</span>
                                        <span className="font-medium">
                                            ₹{(parseFloat(supplier.invoiceAmount) || 0).toLocaleString()}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                    
                    {/* Internal Notes */}
                    <div className="mt-6">
                        <label className="block text-sm font-medium mb-1">Internal Notes</label>
                        <textarea
                            value={form.values.internalPaymentNotes || ''}
                            onChange={(e) => form.setFieldValue('internalPaymentNotes', e.target.value)}
                            placeholder="Add internal notes about payments, margins, etc..."
                            rows="3"
                            className="w-full px-3 py-2 rounded-lg border border-[#E8DFC9] focus:outline-none focus:border-[#C69C6D]"
                        />
                    </div>
                </div>
            </div>
            
            {/* Summary Cards */}
            {tripCost > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
                    <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                        <div className="text-sm text-green-600 mb-1">Total Revenue</div>
                        <div className="text-2xl font-bold text-green-700">₹{tripCost.toLocaleString()}</div>
                    </div>
                    
                    <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                        <div className="text-sm text-red-600 mb-1">Total Costs</div>
                        <div className="text-2xl font-bold text-red-700">₹{totalSupplierCost.toLocaleString()}</div>
                    </div>
                    
                    <div className={`${profit >= 0 ? 'bg-blue-50 border-blue-200' : 'bg-orange-50 border-orange-200'} rounded-lg p-4`}>
                        <div className={`text-sm ${profit >= 0 ? 'text-blue-600' : 'text-orange-600'} mb-1`}>
                            {profit >= 0 ? 'Net Profit' : 'Net Loss'}
                        </div>
                        <div className={`text-2xl font-bold ${profit >= 0 ? 'text-blue-700' : 'text-orange-700'}`}>
                            ₹{Math.abs(profit).toLocaleString()}
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}

export default PaymentDetails