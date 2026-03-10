import React from 'react';
import {
  X,
  Calendar,
  Users,
  MapPin,
  FileText,
  DollarSign,
  CreditCard,
  Phone,
  Mail,
  User,
  Clock,
  AlertCircle,
  CheckCircle,
  Download,
  Edit,
  Printer
} from 'lucide-react';

function ReviewBooking({ values, opened, setClosed }) {
  if (!opened) return null;

  // Helper function to format date
  const formatDate = (dateString) => {
    if (!dateString) return 'Not specified';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      weekday: 'short',
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  // Get date for a specific itinerary day index (0-based)
  const getDateForDay = (dayIndex) => {
    if (!values.startDate) return '';
    const start = new Date(values.startDate);
    const current = new Date(start);
    current.setDate(start.getDate() + dayIndex);
    return current.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' });
  };

  // Calculate total group size
  const totalGroupSize = (parseInt(values.adults) || 0) + (parseInt(values.children) || 0);

  // Supplier total (sum of supplier invoice amounts)
  const supplierTotal = (values.suppliers || []).reduce((sum, s) => {
    const amt = Number(s.invoiceAmount) || 0;
    return sum + amt;
  }, 0);

  // Profit / Loss and margin
  const tripCost = Number(values.tripCost) || 0;
  const profitLoss = tripCost - supplierTotal;
  const margin = tripCost > 0 ? (profitLoss / tripCost) * 100 : 0;

  // Payment status component
  const PaymentStatus = ({ status }) => (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
      status?.toLowerCase() === 'paid' 
        ? 'bg-green-100 text-green-800' 
        : 'bg-yellow-100 text-yellow-800'
    }`}>
      {status === 'paid' ? <CheckCircle className="w-3 h-3 mr-1" /> : <AlertCircle className="w-3 h-3 mr-1" />}
      {status || 'Pending'}
    </span>
  );

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-gray-900 bg-opacity-50">
      <div className="min-h-screen px-4 text-center">
        {/* Modal Panel */}
        <div className="inline-block w-full max-w-6xl my-8 text-left align-middle transition-all transform bg-white shadow-xl rounded-2xl">
          
          {/* Header with Brand Color */}
          <div className="sticky top-0 z-10 flex items-center justify-between px-6 py-4 bg-white border-b rounded-t-2xl">
            <div className="flex items-center space-x-3">
              <div className="p-2 rounded-lg" style={{ backgroundColor: '#6B4A2B' }}>
                <FileText className="w-5 h-5 text-white" />
              </div>
              <h2 className="text-xl font-semibold text-gray-900">Booking Review</h2>
            </div>
            <div className="flex items-center space-x-2">
              <button className="p-2 text-gray-400 hover:text-gray-500 hover:bg-gray-100 rounded-lg">
                <Printer className="w-5 h-5" />
              </button>
              <button className="p-2 text-gray-400 hover:text-gray-500 hover:bg-gray-100 rounded-lg">
                <Download className="w-5 h-5" />
              </button>
              <button className="p-2 text-gray-400 hover:text-gray-500 hover:bg-gray-100 rounded-lg">
                <Edit className="w-5 h-5" />
              </button>
              <button
                onClick={setClosed}
                className="p-2 text-gray-400 hover:text-gray-500 hover:bg-gray-100 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Main Content */}
          <div className="px-6 py-6 max-h-[calc(100vh-200px)] overflow-y-auto">
            {/* Customer Information Card */}
            <div className="mb-6 overflow-hidden bg-white border border-gray-200 rounded-xl">
              <div className="px-4 py-3 border-b border-gray-200" style={{ backgroundColor: '#F8F5F1' }}>
                <h3 className="text-sm font-medium text-gray-900">Customer Information</h3>
              </div>
              <div className="grid grid-cols-1 gap-4 p-4 md:grid-cols-2 lg:grid-cols-4">
                <div className="flex items-start space-x-3">
                  <User className="w-5 h-5 mt-0.5" style={{ color: '#6B4A2B' }} />
                  <div>
                    <p className="text-xs text-gray-500">Name</p>
                    <p className="text-sm font-medium text-gray-900">{values.name || 'Not specified'}</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <Mail className="w-5 h-5 mt-0.5" style={{ color: '#6B4A2B' }} />
                  <div>
                    <p className="text-xs text-gray-500">Email</p>
                    <p className="text-sm font-medium text-gray-900">{values.email || 'Not specified'}</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <Phone className="w-5 h-5 mt-0.5" style={{ color: '#6B4A2B' }} />
                  <div>
                    <p className="text-xs text-gray-500">Contact Number</p>
                    <p className="text-sm font-medium text-gray-900">{values.contactNumber || 'Not specified'}</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <Users className="w-5 h-5 mt-0.5" style={{ color: '#6B4A2B' }} />
                  <div>
                    <p className="text-xs text-gray-500">Group Size</p>
                    <p className="text-sm font-medium text-gray-900">
                      {totalGroupSize} ({values.adults || 0} Adults, {values.children || 0} Children)
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Trip Details Card */}
            <div className="mb-6 overflow-hidden bg-white border border-gray-200 rounded-xl">
              <div className="px-4 py-3 border-b border-gray-200" style={{ backgroundColor: '#F8F5F1' }}>
                <h3 className="text-sm font-medium text-gray-900">Trip Details</h3>
              </div>
              <div className="grid grid-cols-1 gap-4 p-4 md:grid-cols-2 lg:grid-cols-3">
                <div className="flex items-start space-x-3">
                  <Calendar className="w-5 h-5 mt-0.5" style={{ color: '#6B4A2B' }} />
                  <div>
                    <p className="text-xs text-gray-500">Duration</p>
                    <p className="text-sm font-medium text-gray-900">
                      {formatDate(values.startDate)} - {formatDate(values.endDate)}
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <Clock className="w-5 h-5 mt-0.5" style={{ color: '#6B4A2B' }} />
                  <div>
                    <p className="text-xs text-gray-500">Guide Language</p>
                    <p className="text-sm font-medium text-gray-900">{values.guideLanguage || 'Not specified'}</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <Users className="w-5 h-5 mt-0.5" style={{ color: '#6B4A2B' }} />
                  <div>
                    <p className="text-xs text-gray-500">Dietary Preference</p>
                    <p className="text-sm font-medium text-gray-900 capitalize">{values.dietary || 'Not specified'}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Itinerary Card */}
            {values.itinerary && values.itinerary.length > 0 && (
              <div className="mb-6 overflow-hidden bg-white border border-gray-200 rounded-xl">
                <div className="px-4 py-3 border-b border-gray-200" style={{ backgroundColor: '#F8F5F1' }}>
                  <h3 className="text-sm font-medium text-gray-900">Itinerary</h3>
                </div>
                <div className="divide-y divide-gray-200">
                  {values.itinerary.map((day, dayIndex) => (
                    <div key={dayIndex} className="p-4">
                      <h4 className="mb-3 text-sm font-medium text-gray-700">
                        Day {dayIndex + 1} - {getDateForDay(dayIndex)}
                      </h4>
                      {day.events && day.events.length > 0 ? (
                        <div className="space-y-3">
                          {day.events.map((event, eventIndex) => (
                            <div key={eventIndex} className="flex items-start space-x-3">
                              <div className="flex-shrink-0 w-16 text-xs text-gray-500">{event.time}</div>
                              <div className="flex-1">
                                <p className="text-sm font-medium text-gray-900">{event.name}</p>
                                {event.notes && (
                                  <p className="text-xs text-gray-500">{event.notes}</p>
                                )}
                              </div>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <p className="text-sm text-gray-500">No events scheduled</p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Suppliers Card */}
            {values.suppliers && values.suppliers.length > 0 && (
              <div className="mb-6 overflow-hidden bg-white border border-gray-200 rounded-xl">
                <div className="px-4 py-3 border-b border-gray-200" style={{ backgroundColor: '#F8F5F1' }}>
                  <h3 className="text-sm font-medium text-gray-900">Suppliers</h3>
                </div>
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Supplier</th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Invoice #</th>
                        <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase">Amount</th>
                        <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase">Advance</th>
                        <th className="px-4 py-3 text-center text-xs font-medium text-gray-500 uppercase">Advance Status</th>
                        <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase">Balance</th>
                        <th className="px-4 py-3 text-center text-xs font-medium text-gray-500 uppercase">Balance Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {values.suppliers.map((supplier) => (
                        <tr key={supplier.id}>
                          <td className="px-4 py-3">
                            <div>
                              <p className="text-sm font-medium text-gray-900">{supplier.supplierName}</p>
                              {supplier.notes && (
                                <p className="text-xs text-gray-500">{supplier.notes}</p>
                              )}
                            </div>
                          </td>
                          <td className="px-4 py-3 text-sm text-gray-900">{supplier.invoiceNumber}</td>
                          <td className="px-4 py-3 text-sm text-right text-gray-900">
                            {new Intl.NumberFormat().format(supplier.invoiceAmount)}
                          </td>
                          <td className="px-4 py-3 text-sm text-right text-gray-900">
                            {new Intl.NumberFormat().format(supplier.advanceAmount)}
                          </td>
                          <td className="px-4 py-3 text-center">
                            <PaymentStatus status={supplier.advanceStatus} />
                          </td>
                          <td className="px-4 py-3 text-sm text-right text-gray-900">
                            {new Intl.NumberFormat().format(supplier.balanceAmount)}
                          </td>
                          <td className="px-4 py-3 text-center">
                            <PaymentStatus status={supplier.balanceStatus} />
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Financial Summary Card */}
            <div className="mb-6 overflow-hidden bg-white border border-gray-200 rounded-xl">
              <div className="px-4 py-3 border-b border-gray-200" style={{ backgroundColor: '#F8F5F1' }}>
                <h3 className="text-sm font-medium text-gray-900">Financial Summary</h3>
              </div>
              <div className="grid grid-cols-1 gap-6 p-4 md:grid-cols-3 lg:grid-cols-3">
                <div>
                  <p className="text-xs text-gray-500">Total Trip Cost</p>
                  <p className="text-2xl font-semibold" style={{ color: '#6B4A2B' }}>
                    {new Intl.NumberFormat().format(tripCost)}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-gray-500">Advance Paid</p>
                  <p className="text-2xl font-semibold text-green-600">
                    {new Intl.NumberFormat().format(values.advancePaid || 0)}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-gray-500">Balance Due</p>
                  <p className="text-2xl font-semibold text-red-600">
                    {new Intl.NumberFormat().format(tripCost - (values.advancePaid || 0))}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-gray-500">Supplier Total</p>
                  <p className="text-lg font-medium text-gray-900">
                    {new Intl.NumberFormat().format(supplierTotal)}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-gray-500">Profit / Loss</p>
                  <p className={`text-2xl font-semibold ${profitLoss >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                    {profitLoss >= 0 ? '+' : '-'}{new Intl.NumberFormat().format(Math.abs(Math.round(profitLoss)))}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-gray-500">Margin</p>
                  <p className="text-lg font-medium text-gray-900">
                    {margin >= 0 ? '' : '-'}{Math.abs(margin).toFixed(2)}%
                  </p>
                </div>
              </div>
            </div>

            {/* Notes and Additional Information */}
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {/* Client Payment Notes */}
              {values.clientPaymentNotes && (
                <div className="overflow-hidden bg-white border border-gray-200 rounded-xl">
                  <div className="px-4 py-3 border-b border-gray-200" style={{ backgroundColor: '#F8F5F1' }}>
                    <h3 className="text-sm font-medium text-gray-900">Client Payment Notes</h3>
                  </div>
                  <div className="p-4">
                    <p className="text-sm text-gray-700">{values.clientPaymentNotes}</p>
                  </div>
                </div>
              )}

              {/* Internal Payment Notes */}
              {values.internalPaymentNotes && (
                <div className="overflow-hidden bg-white border border-gray-200 rounded-xl">
                  <div className="px-4 py-3 border-b border-gray-200" style={{ backgroundColor: '#F8F5F1' }}>
                    <h3 className="text-sm font-medium text-gray-900">Internal Payment Notes</h3>
                  </div>
                  <div className="p-4">
                    <p className="text-sm text-gray-700">{values.internalPaymentNotes}</p>
                  </div>
                </div>
              )}

              {/* Extra Activities */}
              {values.extraActivitiesNotes && (
                <div className="overflow-hidden bg-white border border-gray-200 rounded-xl">
                  <div className="px-4 py-3 border-b border-gray-200" style={{ backgroundColor: '#F8F5F1' }}>
                    <h3 className="text-sm font-medium text-gray-900">Extra Activities</h3>
                  </div>
                  <div className="p-4">
                    <p className="text-sm text-gray-700">{values.extraActivitiesNotes}</p>
                  </div>
                </div>
              )}

              {/* Inclusions & Exclusions */}
              <div className="overflow-hidden bg-white border border-gray-200 rounded-xl">
                <div className="px-4 py-3 border-b border-gray-200" style={{ backgroundColor: '#F8F5F1' }}>
                  <h3 className="text-sm font-medium text-gray-900">Inclusions & Exclusions</h3>
                </div>
                <div className="p-4 space-y-3">
                  {values.inclusions && (
                    <div>
                      <p className="text-xs font-medium text-gray-500">Inclusions</p>
                      <p className="text-sm text-gray-700">{values.inclusions}</p>
                    </div>
                  )}
                  {values.exclusions && (
                    <div>
                      <p className="text-xs font-medium text-gray-500">Exclusions</p>
                      <p className="text-sm text-gray-700">{values.exclusions}</p>
                    </div>
                  )}
                  {values.inclusionsExclusionsNotes && (
                    <div>
                      <p className="text-xs font-medium text-gray-500">Additional Notes</p>
                      <p className="text-sm text-gray-700">{values.inclusionsExclusionsNotes}</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Footer Actions */}
          <div className="sticky bottom-0 flex items-center justify-end px-6 py-4 space-x-3 bg-white border-t rounded-b-2xl">
            <button
              onClick={setClosed}
              className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50"
            >
              Close
            </button>
            <button
              className="px-4 py-2 text-sm font-medium text-white rounded-lg hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-offset-2"
              style={{ backgroundColor: '#6B4A2B' }}
            >
              Confirm Booking
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ReviewBooking;