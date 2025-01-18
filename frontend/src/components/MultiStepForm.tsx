import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { CustomSelect, CustomDatePicker } from './CustomFields';
import venueFeaturesCategories from './venue_features.json';
import cateringOptions from './catering_options.json';
import musicOptions from './music_options.json';
import entertainmentDecorationOptions from './entertainment_decoration.json';
import accommodationFeatures from './accommodation_features.json';
import { Country, State, City } from 'country-state-city';
import DateTimePicker from './DateTimePicker';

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

const StyledInput = styled.input`
    width: 100%;
    background-color: white;
    color: black;
    border: 1px solid #ccc;
    border-radius: 4px;
    padding: 8px 12px;
    font-size: 16px;
    box-shadow: none;
    transition: all 0.2s ease-in-out;

    &:focus {
        border-color: #007BFF;
        outline: none;
        box-shadow: 0 0 4px rgba(0, 123, 255, 0.5);
    }

    &::placeholder {
        color: #aaa;
        font-style: italic;
    }

    &:hover {
        border-color: #999;
    }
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
        selectedCuisine: '',
        cateringSelections: {
            main_dishes: [],
            appetizers: [],
            drinks: [],
            desserts: []
        },
        musicSelectionMethod: '',
        musicOptions: [],
        selectedEntertainment: [],
        selectedDecoration: [],
        transportationRequired: '',
        transportationDetails: {},
        accommodationRequired: '',
        accommodationAttendees: 0,
        selectedAccommodationFeatures: []
    });

    const [countryList, setCountryList] = useState<Country[]>([]);
    const [stateList, setStateList] = useState<State[]>([]);
    const [cityList, setCityList] = useState<City[]>([]);

    const transportationTypes = ["Bus", "Van", "Car", "Shuttle", "Train", "Airplane"];

    useEffect(() => {
        setCountryList(Country.getAllCountries());
        console.log('FormData Updated:', formData);
    }, [formData]);

    const handleNext = () => {
        if (step === 6 && formData.transportationRequired === 'no') {
            setStep((prev) => prev + 2); // Skip Step 7
        } else if (step === 8 && formData.accommodationRequired === 'no') {
            setStep((prev) => prev + 2); // Skip Step 9
        } else {
            setStep((prev) => prev + 1);
        }
    };

    const handlePrev = () => {
        setStep((prev) => prev - 1);
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: name === 'numberOfGuests' || name === 'numberOfChildren' || name === 'numberOfMen' || name === 'numberOfWomen' ? parseInt(value) : value,
        });

        if (name === 'musicSelectionMethod') {
            let options = [];
            if (value === 'genre') {
                options = musicOptions.genres;
            } else if (value === 'mood') {
                options = musicOptions.moods;
            } else if (value === 'theme') {
                options = musicOptions.themes;
            }
            setFormData({ ...formData, musicSelectionMethod: value, musicOptions: options });
        }
    };


    const toggleCateringSelection = (category: string, item: string) => {
        const updatedSelections = { ...formData.cateringSelections };
        if (updatedSelections[category].includes(item)) {
            updatedSelections[category] = updatedSelections[category].filter((i) => i !== item);
        } else {
            updatedSelections[category] = [...updatedSelections[category], item];
        }
        setFormData({ ...formData, cateringSelections: updatedSelections });
    };

    const toggleAccommodationFeature = (feature: string) => {
        const updatedFeatures = formData.selectedAccommodationFeatures.includes(feature)
            ? formData.selectedAccommodationFeatures.filter((f) => f !== feature)
            : [...formData.selectedAccommodationFeatures, feature];
        setFormData({ ...formData, selectedAccommodationFeatures: updatedFeatures });
    };

    const updateTransportationDetails = (type: string, count: number) => {
        setFormData({
            ...formData,
            transportationDetails: {
                ...formData.transportationDetails,
                [type]: count
            }
        });
    };

    const renderSummary = () => {
        return (
            <div>
                <h3>Summary</h3>
                <p><strong>Start Datetime:</strong> {formData.startDatetime}</p>
                <p><strong>End Datetime:</strong> {formData.endDatetime}</p>
                <p><strong>Number of Guests:</strong> {formData.numberOfGuests}</p>
                {formData.defineDetails === 'yes' && (
                    <div>
                        <p><strong>Children:</strong> {formData.numberOfChildren}</p>
                        <p><strong>Men:</strong> {formData.numberOfMen}</p>
                        <p><strong>Women:</strong> {formData.numberOfWomen}</p>
                    </div>
                )}
                <p><strong>Country:</strong> {formData.country}</p>
                <p><strong>State:</strong> {formData.state}</p>
                <p><strong>City:</strong> {formData.city}</p>
                <p><strong>Selected Venue Features:</strong> {formData.selectedFeatures.join(', ')}</p>
                <p><strong>Selected Cuisine:</strong> {formData.selectedCuisine}</p>
                <p><strong>Catering Selections:</strong></p>
                <ul>
                    <li><strong>Main Dishes:</strong> {formData.cateringSelections.main_dishes.join(', ')}</li>
                    <li><strong>Appetizers:</strong> {formData.cateringSelections.appetizers.join(', ')}</li>
                    <li><strong>Drinks:</strong> {formData.cateringSelections.drinks.join(', ')}</li>
                    <li><strong>Desserts:</strong> {formData.cateringSelections.desserts.join(', ')}</li>
                </ul>
                <p><strong>Music Selection Method:</strong> {formData.musicSelectionMethod}</p>
                <p><strong>Selected Music Options:</strong> {formData.musicOptions.join(', ')}</p>
                <p><strong>Selected Entertainment:</strong> {formData.selectedEntertainment.join(', ')}</p>
                <p><strong>Selected Decoration:</strong> {formData.selectedDecoration.join(', ')}</p>
                <p><strong>Transportation Required:</strong> {formData.transportationRequired}</p>
                {formData.transportationRequired === 'yes' && (
                    <ul>
                        {Object.entries(formData.transportationDetails).map(([type, count]) => (
                            <li key={type}>{type}: {count}</li>
                        ))}
                    </ul>
                )}
                <p><strong>Accommodation Required:</strong> {formData.accommodationRequired}</p>
                {formData.accommodationRequired === 'yes' && (
                    <div>
                        <p><strong>Number of Attendees:</strong> {formData.accommodationAttendees}</p>
                        <p><strong>Selected Accommodation Features:</strong> {formData.selectedAccommodationFeatures.join(', ')}</p>
                    </div>
                )}
            </div>
        );
    };

    const renderStep = () => {
        if (step === 1) {
            return (
                <StepContainer>
                    <label>
                        Event Date & Time:
                        <DateTimePicker
                            name="dateTimeRange"
                            value={{
                                startDate: formData.startDatetime as string,
                                endDate: formData.endDatetime as string,
                            }}
                            onChange={(selection) => {
                                console.log('Selected Dates:', selection);
                                setFormData({
                                    ...formData,
                                    startDatetime: selection.startDate,
                                    endDatetime: selection.endDate,
                                });
                            }}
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
                            onChange={(e) => {
                                const selectedCountry = e.target.value;
                                setFormData({
                                    ...formData,
                                    country: selectedCountry,
                                    state: '',
                                    city: ''
                                });
        
                                // Fetch states for the selected country
                                const countryObj = Country.getCountryByCode(selectedCountry);
                                if (countryObj) {
                                    setStateList(State.getStatesOfCountry(countryObj.isoCode));
                                    setCityList([]); // Clear cities when a new country is selected
                                }
                            }}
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
                                onChange={(e) => {
                                    const selectedState = e.target.value;
                                    setFormData({
                                        ...formData,
                                        state: selectedState,
                                        city: ''
                                    });
        
                                    // Fetch cities for the selected state
                                    const stateObj = State.getStateByCodeAndCountry(selectedState, formData.country as string);
                                    if (stateObj) {
                                        setCityList(City.getCitiesOfState(stateObj.countryCode, stateObj.isoCode));
                                    }
                                }}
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
                                onChange={(e) =>
                                    setFormData({
                                        ...formData,
                                        city: e.target.value
                                    })
                                }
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
                                <div key={feature}>
                                    <input
                                        type="checkbox"
                                        id={feature}
                                        checked={(formData.selectedFeatures as string[]).includes(feature)}
                                        onChange={() => {
                                            const updatedFeatures = formData.selectedFeatures.includes(feature)
                                                ? formData.selectedFeatures.filter((f) => f !== feature)
                                                : [...formData.selectedFeatures, feature];
                                            setFormData({ ...formData, selectedFeatures: updatedFeatures });
                                        }}
                                    />
                                    <label htmlFor={feature}>{feature}</label>
                                </div>
                            ))}
                        </div>
                    ))}
                </StepContainer>
            );
        }
        
        if (step === 3) {
            return (
                <StepContainer>
                    <label>
                        Select Cuisine:
                        <select
                            name="selectedCuisine"
                            value={formData.selectedCuisine as string}
                            onChange={handleChange}
                        >
                            <option value="">--Choose a Cuisine--</option>
                            {cateringOptions.cuisines.map((cuisine) => (
                                <option key={cuisine.name} value={cuisine.name}>
                                    {cuisine.name}
                                </option>
                            ))}
                        </select>
                    </label>
        
                    {formData.selectedCuisine && (
                        <>
                            <h4>Main Dishes:</h4>
                            {cateringOptions.cuisines
                                .find((c) => c.name === formData.selectedCuisine)
                                ?.main_dishes.map((dish) => (
                                    <div key={dish}>
                                        <input
                                            type="checkbox"
                                            id={dish}
                                            checked={formData.cateringSelections.main_dishes.includes(dish)}
                                            onChange={() => toggleCateringSelection('main_dishes', dish)}
                                        />
                                        <label htmlFor={dish}>{dish}</label>
                                    </div>
                                ))}
        
                            <h4>Appetizers:</h4>
                            {cateringOptions.cuisines
                                .find((c) => c.name === formData.selectedCuisine)
                                ?.appetizers.map((appetizer) => (
                                    <div key={appetizer}>
                                        <input
                                            type="checkbox"
                                            id={appetizer}
                                            checked={formData.cateringSelections.appetizers.includes(appetizer)}
                                            onChange={() => toggleCateringSelection('appetizers', appetizer)}
                                        />
                                        <label htmlFor={appetizer}>{appetizer}</label>
                                    </div>
                                ))}
        
                            <h4>Drinks:</h4>
                            {cateringOptions.cuisines
                                .find((c) => c.name === formData.selectedCuisine)
                                ?.drinks.map((drink) => (
                                    <div key={drink}>
                                        <input
                                            type="checkbox"
                                            id={drink}
                                            checked={formData.cateringSelections.drinks.includes(drink)}
                                            onChange={() => toggleCateringSelection('drinks', drink)}
                                        />
                                        <label htmlFor={drink}>{drink}</label>
                                    </div>
                                ))}
        
                            <h4>Desserts:</h4>
                            {cateringOptions.cuisines
                                .find((c) => c.name === formData.selectedCuisine)
                                ?.desserts.map((dessert) => (
                                    <div key={dessert}>
                                        <input
                                            type="checkbox"
                                            id={dessert}
                                            checked={formData.cateringSelections.desserts.includes(dessert)}
                                            onChange={() => toggleCateringSelection('desserts', dessert)}
                                        />
                                        <label htmlFor={dessert}>{dessert}</label>
                                    </div>
                                ))}
                        </>
                    )}
                </StepContainer>
            );
        }
        

        if (step === 4) {
            return (
                <StepContainer>
                    <label>
                        How would you like to choose the music?
                        <select
                            name="musicSelectionMethod"
                            value={formData.musicSelectionMethod}
                            onChange={handleChange}
                        >
                            <option value="">--Choose an Option--</option>
                            <option value="genre">By Genre</option>
                            <option value="mood">By Mood</option>
                            <option value="theme">By Event Theme</option>
                        </select>
                    </label>
        
                    {formData.musicOptions.length > 0 && (
                        <div>
                            <h4>Available Options:</h4>
                            {formData.musicOptions.map((option) => (
                                <div key={option}>
                                    <input type="checkbox" id={option} />
                                    <label htmlFor={option}>{option}</label>
                                </div>
                            ))}
                        </div>
                    )}
                </StepContainer>
            );
        }

        if (step === 5) {
            return (
                <StepContainer>
                    <h3>Entertainment Options</h3>
                    {Object.entries(entertainmentDecorationOptions.entertainment).map(([category, activities]) => (
                        <div key={category}>
                            <h4>{category}</h4>
                            {activities.map((activity: string) => (
                                <div key={activity}>
                                    <input
                                        type="checkbox"
                                        id={activity}
                                        checked={(formData.selectedEntertainment as string[]).includes(activity)}
                                        onChange={() => toggleSelection('selectedEntertainment', activity)}
                                    />
                                    <label htmlFor={activity}>{activity}</label>
                                </div>
                            ))}
                        </div>
                    ))}

                    <h3>Decoration Options</h3>
                    {Object.entries(entertainmentDecorationOptions.decoration).map(([category, items]) => (
                        <div key={category}>
                            <h4>{category}</h4>
                            {items.map((item: string) => (
                                <div key={item}>
                                    <input
                                        type="checkbox"
                                        id={item}
                                        checked={(formData.selectedDecoration as string[]).includes(item)}
                                        onChange={() => toggleSelection('selectedDecoration', item)}
                                    />
                                    <label htmlFor={item}>{item}</label>
                                </div>
                            ))}
                        </div>
                    ))}
                </StepContainer>
            );
        }

        if (step === 6) {
            return (
                <StepContainer>
                    <label>
                        Are there any guests requiring transportation?
                        <select
                            name="transportationRequired"
                            value={formData.transportationRequired}
                            onChange={handleChange}
                        >
                            <option value="">--Choose an Option--</option>
                            <option value="yes">Yes</option>
                            <option value="no">No</option>
                        </select>
                    </label>
                </StepContainer>
            );
        }

        if (step === 7) {
            return (
                <StepContainer>
                    <h3>Transportation Details</h3>
                    {transportationTypes.map((type) => (
                        <div key={type}>
                            <label>{type}:</label>
                            <input
                                type="number"
                                min="0"
                                name={type}
                                value={(formData.transportationDetails as Record<string, number>)[type] || 0}
                                onChange={(e) =>
                                    updateTransportationDetails(type, parseInt(e.target.value) || 0)
                                }
                            />
                        </div>
                    ))}
                </StepContainer>
            );
        }

        if (step === 8) {
            return (
                <StepContainer>
                    <label>
                        Are there any guests requiring accommodation?
                        <select
                            name="accommodationRequired"
                            value={formData.accommodationRequired}
                            onChange={(e) =>
                                setFormData({
                                    ...formData,
                                    accommodationRequired: e.target.value
                                })
                            }
                        >
                            <option value="">--Choose an Option--</option>
                            <option value="yes">Yes</option>
                            <option value="no">No</option>
                        </select>
                    </label>
                </StepContainer>
            );
        }

        if (step === 9) {
            return (
                <StepContainer>
                    <label>
                        Number of Attendees Requiring Accommodation:
                        <input
                            type="number"
                            min="0"
                            name="accommodationAttendees"
                            value={formData.accommodationAttendees || 0}
                            onChange={handleChange}
                        />
                    </label>

                    <h3>Accommodation Features</h3>
                    {Object.entries(accommodationFeatures.categories).map(([category, features]) => (
                        <div key={category}>
                            <h4>{category}</h4>
                            {features.map((feature: string) => (
                                <div key={feature}>
                                    <input
                                        type="checkbox"
                                        id={feature}
                                        checked={formData.selectedAccommodationFeatures.includes(feature)}
                                        onChange={() => toggleAccommodationFeature(feature)}
                                    />
                                    <label htmlFor={feature}>{feature}</label>
                                </div>
                            ))}
                        </div>
                    ))}
                </StepContainer>
            );
        }

        if (step === 10) {
            return (
                <StepContainer>
                    {renderSummary()}
                    <button onClick={() => alert('Form Submitted!')}>Submit</button>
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
            {step < 10 && <button onClick={handleNext}>Next</button>}
            </ButtonContainer>
        </FormContainer>
    );
};

export default MultiStepForm;