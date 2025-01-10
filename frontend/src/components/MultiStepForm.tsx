import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { CustomSelect, CustomDatePicker } from './CustomFields';
import venueFeaturesCategories from './venue_features.json';
import { Country, State, City } from 'country-state-city';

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

const MultiStepForm: React.FC = () => {
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState<Record<string, string | number | string[]>>({
        startDatetime: '',
        endDatetime: '',
        numberOfGuests: 0,
        defineDetails: 'no',
        numberOfChildren: 0,
        numberOfMen: 0,
        numberOfWomen: 0,
        country: '',
        state: '',
        city: '',
        selectedFeatures: [],
    });

    const [countryList, setCountryList] = useState<Country[]>([]);
    const [stateList, setStateList] = useState<State[]>([]);
    const [cityList, setCityList] = useState<City[]>([]);

    useEffect(() => {
        // Fetch country list on mount
        setCountryList(Country.getAllCountries());
    }, []);

    const handleNext = () => setStep((prev) => prev + 1);
    const handlePrev = () => setStep((prev) => prev - 1);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: name === 'numberOfGuests' || name === 'numberOfChildren' || name === 'numberOfMen' || name === 'numberOfWomen' ? parseInt(value) : value,
        });

        if (name === 'country') {
            // Fetch states for selected country
            const selectedCountry = Country.getCountryByCode(value);
            if (selectedCountry) {
                setStateList(State.getStatesOfCountry(selectedCountry.isoCode));
                setCityList([]);
            }
            setFormData({ ...formData, state: '', city: '', country: value });
        }

        if (name === 'state') {
            // Fetch cities for selected state
            const selectedState = State.getStateByCodeAndCountry(value, formData.country as string);
            if (selectedState) {
                setCityList(City.getCitiesOfState(selectedState.countryCode, selectedState.isoCode));
            }
            setFormData({ ...formData, city: '', state: value });
        }
    };

    const toggleFeature = (feature: string) => {
        const currentFeatures = formData.selectedFeatures as string[];
        if (currentFeatures.includes(feature)) {
            setFormData({
                ...formData,
                selectedFeatures: currentFeatures.filter((f) => f !== feature),
            });
        } else {
            setFormData({
                ...formData,
                selectedFeatures: [...currentFeatures, feature],
            });
        }
    };

    const renderStep = () => {
        if (step === 1) {
            return (
                <StepContainer>
                    <label>
                        Start Datetime:
                        <CustomDatePicker
                            name="startDatetime"
                            value={formData.startDatetime as string}
                            onChange={handleChange}
                        />
                    </label>
                    <label>
                        End Datetime:
                        <CustomDatePicker
                            name="endDatetime"
                            value={formData.endDatetime as string}
                            onChange={handleChange}
                        />
                    </label>
                    <label>
                        Number of Guests:
                        <input
                            type="number"
                            name="numberOfGuests"
                            value={formData.numberOfGuests as number}
                            onChange={handleChange}
                        />
                    </label>
                    <label>
                        Would you like to define how many children, men, women?
                        <select
                            name="defineDetails"
                            value={formData.defineDetails as string}
                            onChange={handleChange}
                        >
                            <option value="no">No</option>
                            <option value="yes">Yes</option>
                        </select>
                    </label>
                    {formData.defineDetails === 'yes' && (
                        <>
                            <label>
                                Number of Children:
                                <input
                                    type="number"
                                    name="numberOfChildren"
                                    value={formData.numberOfChildren as number}
                                    onChange={handleChange}
                                />
                            </label>
                            <label>
                                Number of Men:
                                <input
                                    type="number"
                                    name="numberOfMen"
                                    value={formData.numberOfMen as number}
                                    onChange={handleChange}
                                />
                            </label>
                            <label>
                                Number of Women:
                                <input
                                    type="number"
                                    name="numberOfWomen"
                                    value={formData.numberOfWomen as number}
                                    onChange={handleChange}
                                />
                            </label>
                        </>
                    )}
                </StepContainer>
            );
        }

        if (step === 2) {
            return (
                <StepContainer>
                    <label>
                        Country:
                        <select
                            name="country"
                            value={formData.country as string}
                            onChange={handleChange}
                        >
                            <option value="">Select a country</option>
                            {countryList.map((country) => (
                                <option key={country.isoCode} value={country.isoCode}>
                                    {country.name}
                                </option>
                            ))}
                        </select>
                    </label>
                    {stateList.length > 0 && (
                        <label>
                            State/Province:
                            <select
                                name="state"
                                value={formData.state as string}
                                onChange={handleChange}
                            >
                                <option value="">Select a state</option>
                                {stateList.map((state) => (
                                    <option key={state.isoCode} value={state.isoCode}>
                                        {state.name}
                                    </option>
                                ))}
                            </select>
                        </label>
                    )}
                    {cityList.length > 0 && (
                        <label>
                            City:
                            <select
                                name="city"
                                value={formData.city as string}
                                onChange={handleChange}
                            >
                                <option value="">Select a city</option>
                                {cityList.map((city) => (
                                    <option key={city.name} value={city.name}>
                                        {city.name}
                                    </option>
                                ))}
                            </select>
                        </label>
                    )}
                    <label>
                        Venue Features:
                    </label>
                    {Object.entries(venueFeaturesCategories).map(([category, features]) => (
                        <div key={category}>
                            <h4>{category}</h4>
                            {features.map((feature) => (
                                <label key={feature}>
                                    <input
                                        type="checkbox"
                                        checked={(formData.selectedFeatures as string[]).includes(feature)}
                                        onChange={() => toggleFeature(feature)}
                                    />
                                    {feature}
                                </label>
                            ))}
                        </div>
                    ))}
                </StepContainer>
            );
        }

        return null;
    };

    return (
        <FormContainer>
            {renderStep()}
            <ButtonContainer>
                {step > 1 && <button onClick={handlePrev}>Back</button>}
                <button onClick={handleNext}>Next</button>
            </ButtonContainer>
        </FormContainer>
    );
};

export default MultiStepForm;
