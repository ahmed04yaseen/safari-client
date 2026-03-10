import { Divider, Select } from '@mantine/core'
import React from 'react'

function ClientDetails({ form, languagesArray }) {
    return (
        <div>
            <h2 className='text-xl font-semibold mb-4'>Client Details</h2>

            <div className='grid grid-cols-1 md:grid-cols-3 gap-4'>

                <div>
                    <label className='block text-sm font-medium mb-1'>Name</label>
                    <input
                        type="text"
                        {...form.getInputProps('name')}
                        placeholder='Enter client name'
                        className='w-full px-3 py-2 rounded-lg border border-[#E8DFC9] focus:outline-none focus:border-[#C69C6D]'
                    />
                </div>

                <div>
                    <label className='block text-sm font-medium mb-1'>Email</label>
                    <input
                        type="email"
                        {...form.getInputProps('email')}
                        placeholder='Enter client email'
                        className='w-full px-3 py-2 rounded-lg border border-[#E8DFC9] focus:outline-none focus:border-[#C69C6D]'
                    />
                </div>

                <div>
                    <label className='block text-sm font-medium mb-1'>Contact Number</label>
                    <input
                        type="text"
                        {...form.getInputProps('contactNumber')}
                        placeholder='Enter contact number'
                        className='w-full px-3 py-2 rounded-lg border border-[#E8DFC9] focus:outline-none focus:border-[#C69C6D]'
                    />
                </div>

            </div>

            <div className='text-lg font-semibold my-2'>Group size</div>

            <div className='grid grid-cols-1 md:grid-cols-3 gap-4'>

                <div>
                    <label className='block text-sm font-medium mb-1'>No of adults</label>
                    <input
                        type="number"
                        {...form.getInputProps('adults')}
                        placeholder='Enter number of adults'
                        className='w-full px-3 py-2 rounded-lg border border-[#E8DFC9] focus:outline-none focus:border-[#C69C6D]'
                    />
                </div>

                <div>
                    <label className='block text-sm font-medium mb-1'>No of children</label>
                    <input
                        type="number"
                        {...form.getInputProps('children')}
                        placeholder='Enter number of children'
                        className='w-full px-3 py-2 rounded-lg border border-[#E8DFC9] focus:outline-none focus:border-[#C69C6D]'
                    />
                </div>

                <div>
                    <Select
                        label="Dietary"
                        placeholder="Select dietary preference"
                        searchable
                        data={[
                            { value: 'veg', label: 'Veg' },
                            { value: 'nonveg', label: 'Non Veg' },
                            { value: 'vegan', label: 'Vegan' },
                            { value: 'keto', label: 'Keto' },
                            { value: 'gluten_free', label: 'Gluten Free' },
                        ]}
                        {...form.getInputProps('dietary')}
                        styles={{
                            input: {
                                borderColor: '#E8DFC9'
                            }
                        }}
                    />
                </div>
                <div>
                    <Select
                        label="Guide Language"
                        searchable
                        placeholder="Select guide language"
                        data={languagesArray ?? []}
                        {...form.getInputProps('guideLanguage')}
                        styles={{
                            input: {
                                borderColor: '#E8DFC9'
                            }
                        }}
                    />
                </div>

            </div>
        </div>
    )
}

export default ClientDetails