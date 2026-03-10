import React from 'react'
import { Divider } from '@mantine/core'
import { Activity, CheckSquare, Square } from 'lucide-react'

function AdditionalInfo({ form }) {
    return (
        <div className="space-y-6">
            <h2 className="text-xl font-semibold mb-4">Additional Information</h2>
            
            <div className="grid grid-cols-1 gap-6">
                {/* Extra Activities Notes */}
                <div className="bg-white border border-[#E8DFC9] rounded-lg p-6">
                    <div className="flex items-center gap-2 mb-4">
                        <Activity size={20} className="text-[#6B4A2B]" />
                        <h3 className="text-lg font-semibold">Extra Activities</h3>
                    </div>
                    
                    <Divider className="mb-4" />
                    
                    <div>
                        <label className="block text-sm font-medium mb-2">
                            Activities Notes
                        </label>
                        <textarea
                            value={form.values.extraActivitiesNotes || ''}
                            onChange={(e) => form.setFieldValue('extraActivitiesNotes', e.target.value)}
                            placeholder="Enter details about extra activities, optional excursions, add-ons, etc..."
                            rows="6"
                            className="w-full px-3 py-2 rounded-lg border border-[#E8DFC9] focus:outline-none focus:border-[#C69C6D] resize-y"
                        />
                        <p className="text-xs text-gray-400 mt-1">
                            Include any optional activities, costs, booking details, or special requests
                        </p>
                    </div>
                </div>
                
                {/* Inclusions/Exclusions */}
                <div className="bg-white border border-[#E8DFC9] rounded-lg p-6">
                    <div className="flex items-center gap-2 mb-4">
                        {form.values.inclusionsExclusions?.includes('inclusion') ? (
                            <CheckSquare size={20} className="text-green-600" />
                        ) : (
                            <Square size={20} className="text-[#6B4A2B]" />
                        )}
                        <h3 className="text-lg font-semibold">Inclusions & Exclusions</h3>
                    </div>
                    
                    <Divider className="mb-4" />
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {/* Inclusions */}
                        <div>
                            <label className="block text-sm font-medium mb-2 text-green-700">
                                ✓ Inclusions
                            </label>
                            <textarea
                                value={form.values.inclusions || ''}
                                onChange={(e) => form.setFieldValue('inclusions', e.target.value)}
                                placeholder="What's included in the package?&#10;• Accommodation&#10;• Meals&#10;• Transport&#10;• Guide services&#10;• Entrance fees"
                                rows="8"
                                className="w-full px-3 py-2 rounded-lg border border-[#E8DFC9] focus:outline-none focus:border-[#C69C6D] resize-y"
                            />
                        </div>
                        
                        {/* Exclusions */}
                        <div>
                            <label className="block text-sm font-medium mb-2 text-red-600">
                                ✗ Exclusions
                            </label>
                            <textarea
                                value={form.values.exclusions || ''}
                                onChange={(e) => form.setFieldValue('exclusions', e.target.value)}
                                placeholder="What's not included?&#10;• Personal expenses&#10;• Travel insurance&#10;• Visa fees&#10;• Optional activities&#10;• Tips & gratuities"
                                rows="8"
                                className="w-full px-3 py-2 rounded-lg border border-[#E8DFC9] focus:outline-none focus:border-[#C69C6D] resize-y"
                            />
                        </div>
                    </div>
                    
                    {/* Combined Inclusions/Exclusions Notes (optional) */}
                    <div className="mt-4">
                        <label className="block text-sm font-medium mb-2">
                            Additional Notes (Inclusions/Exclusions)
                        </label>
                        <textarea
                            value={form.values.inclusionsExclusionsNotes || ''}
                            onChange={(e) => form.setFieldValue('inclusionsExclusionsNotes', e.target.value)}
                            placeholder="Any additional notes about what's included or excluded..."
                            rows="3"
                            className="w-full px-3 py-2 rounded-lg border border-[#E8DFC9] focus:outline-none focus:border-[#C69C6D]"
                        />
                    </div>
                </div>
            </div>
            
           
        </div>
    )
}

export default AdditionalInfo