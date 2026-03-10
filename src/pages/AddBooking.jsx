import { Button, Stepper } from '@mantine/core'
import React, { useEffect, useMemo, useState } from 'react'
import { useForm } from '@mantine/form';
import z from 'zod';
import ClientDetails from '../components/booking/ClientDetails';
import { useGetLanguages, useGetSuppliers } from '../queries/Common';
import TripInfo from '../components/booking/TripInfo';
import Suppliers from '../components/booking/Suppliers';
import PaymentDetails from '../components/booking/PaymentDetails';
import AdditionalInfo from '../components/booking/AdditionalInfo';
import ReviewBooking from '../components/booking/ReviewBooking';

function AddBooking() {
    const { data: languages } = useGetLanguages();
    const {data: suppliers} = useGetSuppliers();
    const [active, setActive] = React.useState(0);
    const [review, setReview] = useState(false)
    const form = useForm({
        mode: 'uncontrolled',
        initialValues: {
            name: '',
            email: '',
            contactNumber: '',
            adults: 0,
            children: 0,
            dietary: "veg",
            groupSize: [],
            guideLanguage: 'English',
            startDate: '',
            endDate: '',
            itinerary: [],
        },

        validate: {
            name: (value) => {
                try {
                    z.string().min(2, { message: 'Name must have at least 2 letters' }).parse(value);
                    return null;
                } catch (error) {
                    return error.errors[0].message;
                }
            },
            email: (value) => {
                if (!value) return null;
                try {
                    z.string().email({ message: 'Invalid email address' }).parse(value);
                    return null;
                } catch (error) {
                    return error.errors[0].message;
                }
            },
            contactNumber: () => null,
            dietary: () => null,
            groupSize: () => null,
            guideLanguage: () => null,
        },
    });

    const languagesArray = useMemo(() => {
        if (languages) {
            return languages?.data?.map(lang => ({ value: lang.name, label: lang.name }));
        }
        return [];
    }, [languages]);

    const nextStep = () => {
        // Validate current step fields before proceeding
        if (active === 0) {
            const hasError = form.validateField('name').hasError || 
                            (form.values.email && form.validateField('email').hasError);
            if (!hasError) {
                setActive((current) => (current < 4 ? current + 1 : current));
            }
        } else {
            setActive((current) => (current < 4 ? current + 1 : current));
        }
    };

    const prevStep = () => {
        setActive((current) => (current > 0 ? current - 1 : current));
    };

    const isLastStep = active === 4;
    const isFirstStep = active === 0;

   const suppliersArray = useMemo(() => {
        if(suppliers){
            return suppliers?.data?.map(s => ({value: s.name, label: s.name}));
        }
        return [];
    },[suppliers])
console.log(form.values)
    return (
        <div className='h-[calc(100vh-180px)] flex flex-col bg-gray-50'>
            {/* Fixed Header with Stepper */}
            <div className='bg-white border-b border-gray-200 px-6 py-2'>
                <Stepper 
                    size='sm' 
                    active={active} 
                    onStepClick={setActive} 
                    color='#E6C79C'
                    className=' mx-auto'
                >
                    <Stepper.Step label="Client Info" description="Client details" />
                    <Stepper.Step label="Trip Info" description="Trip details" />
                    <Stepper.Step label="Suppliers" description="Supplier details" />
                    <Stepper.Step label="Payments" description="Payment details" />
                    <Stepper.Step label="Miscellaneous" description="Additional information" />
                </Stepper>
            </div>

            {/* Scrollable Content Area */}
            <div className='flex-1 overflow-y-auto '>
                <div className=' mx-auto bg-white min-h-full rounded-lg shadow-sm p-6'>
                    {active === 0 && <ClientDetails form={form} languagesArray={languagesArray} />}
                    {active === 1 && <TripInfo form={form} />}
                    {active === 2 && (
                        <Suppliers form={form} suppliersArray={suppliersArray} />
                    )}
                    {active === 3 && (
                        <PaymentDetails form={form} />
                    )}
                    {active === 4 && (
                       <AdditionalInfo form={form} />
                    )}
                </div>
            </div>

            {/* Fixed Footer with Navigation Buttons */}
            <div className='bg-white border-t border-gray-200 px-6 pt-2'>
                <div className='mx-auto flex justify-between items-center'>
                    <Button 
                        variant='outline' 
                        onClick={prevStep}
                        disabled={isFirstStep}
                        className={`${isFirstStep ? 'opacity-50 cursor-not-allowed' : ''}`}
                        color='#6B4A2B'
                    >
                        Back
                    </Button>
                    
                    <div className='text-sm text-gray-500'>
                        Step {active + 1} of 5
                    </div>
                    
                    <Button 
                        onClick={isLastStep ? () => setReview(true) : nextStep}
                        className='bg-[#6B4A2B] hover:bg-[#8B6A4B] text-white'
                        color='#6B4A2B'
                    >
                        {isLastStep ? 'Review Booking' : 'Next'}
                    </Button>
                </div>
            </div>
            <ReviewBooking opened={review} setClosed={() => setReview(false)} values={form.values} />
        </div>
    );
}

export default AddBooking;