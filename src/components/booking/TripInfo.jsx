import React, { useState, useEffect } from 'react'
import { Divider, Select, Button, TextInput } from '@mantine/core'
import { Calendar, Plus, Trash2 } from 'lucide-react'

function TripInfo({ form }) {
    const [numberOfDays, setNumberOfDays] = useState(0)
    
    // Calculate number of days between start and end date
    useEffect(() => {
        if (form.values.startDate && form.values.endDate) {
            const start = new Date(form.values.startDate)
            const end = new Date(form.values.endDate)
            const diffTime = Math.abs(end - start)
            const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1 // +1 to include both start and end days
            setNumberOfDays(diffDays)
            
            // Initialize itinerary array if not exists or if number of days changed
            const currentItinerary = form.values.itinerary || []
            if (currentItinerary.length !== diffDays) {
                const newItinerary = []
                for (let i = 0; i < diffDays; i++) {
                    if (currentItinerary[i]) {
                        // Preserve existing events for this day
                        newItinerary[i] = currentItinerary[i]
                    } else {
                        // Initialize empty events array for new days
                        newItinerary[i] = { events: [] }
                    }
                }
                form.setFieldValue('itinerary', newItinerary)
            }
        }
    }, [form.values.startDate, form.values.endDate])

    // Get formatted date for a specific day
    const getDateForDay = (dayIndex) => {
        if (!form.values.startDate) return ''
        const start = new Date(form.values.startDate)
        const currentDate = new Date(start)
        currentDate.setDate(start.getDate() + dayIndex)
        return currentDate.toLocaleDateString('en-US', { 
            month: 'short', 
            day: 'numeric',
            year: 'numeric'
        })
    }

    // Add event to a specific day
    const addEvent = (dayIndex) => {
        const currentItinerary = [...(form.values.itinerary || [])]
        if (!currentItinerary[dayIndex]) {
            currentItinerary[dayIndex] = { events: [] }
        }
        if (!currentItinerary[dayIndex].events) {
            currentItinerary[dayIndex].events = []
        }
        currentItinerary[dayIndex].events.push({
            name: '',
            notes: '',
            time: ''
        })
        form.setFieldValue('itinerary', currentItinerary)
    }

    // Update event field
    const updateEvent = (dayIndex, eventIndex, field, value) => {
        const currentItinerary = [...form.values.itinerary]
        currentItinerary[dayIndex].events[eventIndex][field] = value
        form.setFieldValue('itinerary', currentItinerary)
    }

    // Delete event from a day
    const deleteEvent = (dayIndex, eventIndex) => {
        const currentItinerary = [...form.values.itinerary]
        currentItinerary[dayIndex].events.splice(eventIndex, 1)
        form.setFieldValue('itinerary', currentItinerary)
    }

    return (
        <div className="space-y-6">
            <h2 className="text-xl font-semibold mb-4">Trip Information</h2>
            
            {/* Date Selection */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <label className="block text-sm font-medium mb-1">Start Date</label>
                    <input
                        type="date"
                        {...form.getInputProps('startDate')}
                        className="w-full px-3 py-2 rounded-lg border border-[#E8DFC9] focus:outline-none focus:border-[#C69C6D]"
                    />
                </div>
                
                <div>
                    <label className="block text-sm font-medium mb-1">End Date</label>
                    <input
                        type="date"
                        {...form.getInputProps('endDate')}
                        min={form.values.startDate}
                        className="w-full px-3 py-2 rounded-lg border border-[#E8DFC9] focus:outline-none focus:border-[#C69C6D]"
                    />
                </div>
            </div>
            
            {/* Number of Days Display */}
            {numberOfDays > 0 && (
                <div className="bg-[#6B4A2B] text-white px-4 py-3 rounded-lg flex items-center gap-2">
                    <Calendar size={20} />
                    <span className="font-medium">Trip Duration: {numberOfDays} {numberOfDays === 1 ? 'Day' : 'Days'}</span>
                </div>
            )}
            
            <Divider className="my-6" />
            
            {/* Itinerary Section */}
            {numberOfDays > 0 && (
                <div className="space-y-6">
                    <h3 className="text-lg font-semibold">Itinerary</h3>
                    
                    {form.values.itinerary?.map((day, dayIndex) => (
                        <div key={dayIndex} className="border border-[#E8DFC9] rounded-lg p-4">
                            <div className="flex items-center justify-between mb-4">
                                <h4 className="text-md font-semibold text-[#6B4A2B]">
                                    Day {dayIndex + 1} - {getDateForDay(dayIndex)}
                                </h4>
                                <Button
                                    size="xs"
                                    variant="light"
                                    color="green"
                                    onClick={() => addEvent(dayIndex)}
                                    leftSection={<Plus size={16} />}
                                >
                                    Add Event
                                </Button>
                            </div>
                            
                            {/* Events for the day */}
                            {day.events?.map((event, eventIndex) => (
                                <div key={eventIndex} className="bg-gray-50 rounded-lg p-3 mb-3">
                                    <div className="flex items-center justify-between mb-2">
                                        <span className="text-sm font-medium text-gray-600">Event {eventIndex + 1}</span>
                                        <Button
                                            size="xs"
                                            variant="subtle"
                                            color="red"
                                            onClick={() => deleteEvent(dayIndex, eventIndex)}
                                        >
                                            <Trash2 size={16} />
                                        </Button>
                                    </div>
                                    
                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                                        <div>
                                            <label className="block text-xs text-gray-500 mb-1">Time (Optional)</label>
                                            <TextInput
                                                type="time"
                                                value={event.time || ''}
                                                onChange={(e) => updateEvent(dayIndex, eventIndex, 'time', e.target.value)}
                                                placeholder="HH:MM — common: 06:00, 08:00, 12:00"
                                                size="sm"
                                                rightSection={event.time ? (
                                                    <button
                                                        type="button"
                                                        onClick={() => updateEvent(dayIndex, eventIndex, 'time', '')}
                                                        className="text-gray-400 hover:text-gray-600 px-2 text-sm"
                                                        aria-label="Clear time"
                                                    >
                                                        Clear
                                                    </button>
                                                ) : null}
                                                className="w-full"
                                            />
                                            <p className="text-xs text-gray-400 mt-1">You can type or use your device time picker. Leave blank if not needed.</p>
                                        </div>
                                        <div>
                                            <label className="block text-xs text-gray-500 mb-1">Event Name</label>
                                            <input
                                                type="text"
                                                value={event.name || ''}
                                                onChange={(e) => updateEvent(dayIndex, eventIndex, 'name', e.target.value)}
                                                placeholder="e.g., City Tour"
                                                className="w-full px-2 py-1 text-sm rounded border border-[#E8DFC9] focus:outline-none focus:border-[#C69C6D]"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-xs text-gray-500 mb-1">Notes</label>
                                            <input
                                                type="text"
                                                value={event.notes || ''}
                                                onChange={(e) => updateEvent(dayIndex, eventIndex, 'notes', e.target.value)}
                                                placeholder="Additional details"
                                                className="w-full px-2 py-1 text-sm rounded border border-[#E8DFC9] focus:outline-none focus:border-[#C69C6D]"
                                            />
                                        </div>
                                    </div>
                                </div>
                            ))}
                            
                            {(!day.events || day.events.length === 0) && (
                                <p className="text-sm text-gray-400 italic text-center py-4">
                                    No events planned for this day. Click "Add Event" to start planning.
                                </p>
                            )}
                        </div>
                    ))}
                </div>
            )}
        </div>
    )
}

export default TripInfo