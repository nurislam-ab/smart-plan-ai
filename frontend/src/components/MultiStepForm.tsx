import React, { useState } from 'react';
import styled from 'styled-components';
import { CustomSelect, CustomDatePicker } from './CustomFields';

const FormContainer = styled.div`
    width: 600px;
    margin: 0 auto;
    padding: 24px;
    background-color: white;
    border-radius: 12px;
    box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
`;

const ButtonContainer = styled.div`
    display: flex;
    justify-content: space-between;
    margin-top: 24px;
`;

const StepContainer = styled.div`
    display: flex;
    flex-direction: column;
    gap: 16px;
`;

interface FieldProps {
    label: string;
    name: string;
    type?: string;
    component?: React.FC<any>;
    options?: { value: string; label: string }[];
}

const formSteps: { step: number; fields: FieldProps[] }[] = [
    {
        step: 1,
        fields: [
            { label: 'Start date & time', name: 'startDate', component: CustomDatePicker },
            { label: 'End date & time', name: 'endDate', component: CustomDatePicker },
            { label: 'Guests', name: 'guests', type: 'integer'}

        ],
    },
    {
        step: 2,
        fields: [
            {
                label: 'Role',
                name: 'role',
                component: CustomSelect,
                options: [
                    { value: 'admin', label: 'Admin' },
                    { value: 'user', label: 'User' },
                ],
            },
            {
                label: 'Start Date',
                name: 'startDate',
                component: CustomDatePicker,
            },
        ],
    },
];

const MultiStepForm: React.FC = () => {
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState<Record<string, string>>({});

    const handleNext = () => setStep((prev) => prev + 1);
    const handlePrev = () => setStep((prev) => prev - 1);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const handleSubmit = () => {
        console.log('Form Submitted', formData);
    };

    const renderStep = () => {
        const currentStep = formSteps.find((s) => s.step === step);

        if (!currentStep) return null;

        return (
            <StepContainer>
                {currentStep.fields.map((field) => (
                    <label key={field.name}>
                        {field.label}:
                        {field.component ? (
                            <field.component
                                name={field.name}
                                value={formData[field.name] || ''}
                                onChange={handleChange}
                                {...(field.options && { options: field.options })}
                            />
                        ) : (
                            <input
                                type={field.type || 'text'}
                                name={field.name}
                                value={formData[field.name] || ''}
                                onChange={handleChange}
                            />
                        )}
                    </label>
                ))}
            </StepContainer>
        );
    };

    return (
        <FormContainer>
            {renderStep()}
            <ButtonContainer>
                {step > 1 && <button onClick={handlePrev}>Back</button>}
                {step < formSteps.length ? (
                    <button onClick={handleNext}>Next</button>
                ) : (
                    <button onClick={handleSubmit}>Submit</button>
                )}
            </ButtonContainer>
        </FormContainer>
    );
};

export default MultiStepForm;
