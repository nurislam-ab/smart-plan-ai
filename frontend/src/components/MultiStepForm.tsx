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
import TextField from './form/TextField';
import NumberField from './form/NumberField';
import Select from './form/Select';
import ExpandableArea from './form/ExpandbleArea';
import Checkbox from './form/Checkbox';
import { DateRangePicker, Radio, RadioGroup, Button, ButtonGroup, cn, NumberInput } from "@heroui/react";

import {
    today,
    startOfWeek,
    startOfMonth,
    endOfWeek,
    endOfMonth,
    getLocalTimeZone,
} from "@internationalized/date";

import { useLocale, useDateFormatter } from "@react-aria/i18n";

const FormContainer = styled.div`
    // width: 100%;
    margin: 0 auto;
    padding: 24px;
    // background-color: white;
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

const StepIndicator = styled.div`
    display: flex;
    justify-content: space-between;
    margin-bottom: 20px;
`;

const StepItem = styled.div`
    flex: 1;
    padding: 10px;
    text-align: center;
    font-weight: bold;
    cursor: pointer;
    border-bottom: 3px solid;
    ${({ status }) =>
        status === 'current' ? 'color: blue; border-color: blue;' :
            status === 'completed' ? 'color: green; border-color: green;' :
                status === 'error' ? 'color: red; border-color: red;' :
                    'color: gray; border-color: gray;'}
`;

const steps = [
    { title: 'Event Details' },
    { title: 'Location' },
    { title: 'Catering' },
    { title: 'Music' },
    { title: 'Entertainment & Decor' },
    { title: 'Transportation' },
    { title: 'Transportation Details' },
    { title: 'Accommodation' },
    { title: 'Accommodation Details' },
    { title: 'Summary' }
];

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
    const [validationErrors, setValidationErrors] = useState<number[]>([]);

    const transportationTypes = ["Bus", "Van", "Car", "Shuttle", "Train", "Airplane"];

    let defaultDate = {
        start: today(getLocalTimeZone()),
        end: today(getLocalTimeZone()).add({ days: 7 }),
    };

    let [value, setValue] = React.useState(defaultDate);

    let { locale } = useLocale();
    let formatter = useDateFormatter({ dateStyle: "full" });
    let now = today(getLocalTimeZone());
    let nextWeek = {
        start: startOfWeek(now.add({ weeks: 1 }), locale),
        end: endOfWeek(now.add({ weeks: 1 }), locale),
    };

    let nextMonth = {
        start: startOfMonth(now.add({ months: 1 })),
        end: endOfMonth(now.add({ months: 1 })),
    };

    const CustomRadio = (props) => {
        const { children, ...otherProps } = props;

        return (
            <Radio
                {...otherProps}
                classNames={{
                    base: cn(
                        "flex-none m-0 h-8 bg-content1 hover:bg-content2 items-center justify-between",
                        "cursor-pointer rounded-full border-2 border-default-200/60",
                        "data-[selected=true]:border-primary",
                    ),
                    label: "text-tiny text-default-500",
                    labelWrapper: "px-1 m-0",
                    wrapper: "hidden",
                }}
            >
                {children}
            </Radio>
        );
    };

    const validateStep = (currentStep: number) => {
        const errors = [...validationErrors];
        const requiredFields = {
            1: ['startDatetime', 'endDatetime', 'numberOfGuests'],
            2: ['country', 'state', 'city'],
            3: ['selectedCuisine']
        };

        const stepFields = requiredFields[currentStep] || [];
        const hasErrors = stepFields.some(field => !formData[field]);

        if (hasErrors && !errors.includes(currentStep)) {
            errors.push(currentStep);
        } else if (!hasErrors) {
            const index = errors.indexOf(currentStep);
            if (index !== -1) errors.splice(index, 1);
        }
        setValidationErrors(errors);
    };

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
                        {/* <div className="py-2 mb-1 text-md font-semibold">Event Date & Time:</div> */}
                        <div className="flex flex-col gap-4 w-full max-w-sm">
                            <DateRangePicker
                                CalendarBottomContent={
                                    <RadioGroup
                                        aria-label="Date precision"
                                        classNames={{
                                            base: "w-full pb-2",
                                            wrapper:
                                                "-my-2.5 py-2.5 px-3 gap-1 flex-nowrap max-w-[w-[calc(var(--visible-months)_*_var(--calendar-width))]] overflow-scroll",
                                        }}
                                        defaultValue="exact_dates"
                                        orientation="horizontal"
                                    >
                                        <CustomRadio value="exact_dates">Exact dates</CustomRadio>
                                        <CustomRadio value="1_day">1 day</CustomRadio>
                                        <CustomRadio value="2_days">2 days</CustomRadio>
                                        <CustomRadio value="3_days">3 days</CustomRadio>
                                        <CustomRadio value="7_days">7 days</CustomRadio>
                                        <CustomRadio value="14_days">14 days</CustomRadio>
                                    </RadioGroup>
                                }
                                CalendarTopContent={
                                    <ButtonGroup
                                        fullWidth
                                        className="px-3 pb-2 pt-3 bg-content1 [&>button]:text-default-500 [&>button]:border-default-200/60"
                                        radius="full"
                                        size="sm"
                                        variant="bordered"
                                    >
                                        <Button
                                            onPress={() =>
                                                setValue({
                                                    start: now,
                                                    end: now.add({ days: 7 }),
                                                })
                                            }
                                        >
                                            This week
                                        </Button>
                                        <Button onPress={() => setValue(nextWeek)}>Next week</Button>
                                        <Button onPress={() => setValue(nextMonth)}>Next month</Button>
                                    </ButtonGroup>
                                }
                                calendarProps={{
                                    focusedValue: value.start,
                                    onFocusChange: (val) => setValue({ ...value, start: val }),
                                    nextButtonProps: {
                                        variant: "bordered",
                                    },
                                    prevButtonProps: {
                                        variant: "bordered",
                                    },
                                }}
                                label="Event date"
                                value={value}
                                onChange={setValue}
                            />
                            <p className="text-default-500 text-sm">
                                Selected date:{" "}
                                {value
                                    ? formatter.formatRange(
                                        value.start.toDate(getLocalTimeZone()),
                                        value.end.toDate(getLocalTimeZone()),
                                    )
                                    : "--"}
                            </p>
                        </div>
                    
                    <NumberInput
                        aria-label="Guests"
                        className="max-w-xs"
                        defaultValue={0}
                        placeholder="Enter the amount"
                        variant="bordered"
                        name="numberOfGuests"
                        onChange={handleChange}
                        value={formData.numberOfGuests as number}
                    />

                    <label className="block">
                        <div className="py-2 mb-1 text-md font-semibold">Would you like to define how many children, men, women?</div>
                        <select
                            name="defineDetails"
                            value={formData.defineDetails as string}
                            className="border text-sm rounded-lg block w-full p-2.5"
                            onChange={handleChange}
                        >
                            <option value="no">No</option>
                            <option value="yes">Yes</option>
                        </select>
                    </label>

                    {formData.defineDetails === 'yes' && (
                        <>
                            <NumberField
                                name="numberOfChildren"
                                label="Number of Children:"
                                value={formData.numberOfChildren as number}
                                onChange={handleChange}
                            />
                            <NumberField
                                name="numberOfMen"
                                label="Number of Men:"
                                value={formData.numberOfMen as number}
                                onChange={handleChange}
                            />
                            <NumberField
                                name="numberOfWomen"
                                label="Number of Women:"
                                value={formData.numberOfWomen as number}
                                onChange={handleChange}
                            />
                        </>
                    )}
                </StepContainer>
            );
        }

        if (step === 2) {
            return (
                <StepContainer>
                    <Select
                        name="country"
                        value={formData.country as string}
                        label="Country"
                        options={countryList}
                        optionLabelKey='name'
                        optionValueKey='isoCode'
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
                    />

                    {stateList.length > 0 && (
                        <Select
                            name="state"
                            label="State/Province:"
                            value={formData.state as string}
                            defaultValue="State"
                            optionLabelKey="name"
                            optionValueKey="isoCode"
                            options={stateList}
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
                        />
                    )}

                    {cityList.length > 0 && (
                        <Select
                            name="city"
                            value={formData.city as string}
                            options={cityList}
                            label="City"
                            optionLabelKey="name"
                            optionValueKey="name"
                            onChange={(e) => {
                                setFormData({
                                    ...formData,
                                    city: e.target.value
                                })
                            }}
                        />
                    )}

                    <div>
                        <h3 className="block">
                            Venue Features:
                        </h3>
                        {Object.entries(venueFeaturesCategories).map(([category, features]) => (
                            <ExpandableArea
                                key={category}
                                title={category}
                            >
                                {features.map((feature) => (
                                    <Checkbox
                                        key={feature}
                                        name={feature}
                                        id={feature}
                                        label={feature}
                                        checked={(formData.selectedFeatures as string[]).includes(feature)}
                                        onChange={() => {
                                            const updatedFeatures = formData.selectedFeatures.includes(feature)
                                                ? formData.selectedFeatures.filter((f) => f !== feature)
                                                : [...formData.selectedFeatures, feature];
                                            setFormData({ ...formData, selectedFeatures: updatedFeatures });
                                        }}
                                    />
                                ))}
                            </ExpandableArea>
                        ))}
                    </div>
                </StepContainer>
            );
        }

        if (step === 3) {
            return (
                <StepContainer>
                    <Select
                        name="selectedCuisine"
                        value={formData.selectedCuisine as string}
                        options={cateringOptions.cuisines}
                        label="Cuisine"
                        optionLabelKey="name"
                        optionValueKey="name"
                        onChange={handleChange}
                    />

                    {formData.selectedCuisine && (
                        <>
                            <ExpandableArea
                                key="mainDishes"
                                title="Main Dishes"
                            >
                                {cateringOptions.cuisines
                                    .find((c) => c.name === formData.selectedCuisine)
                                    ?.main_dishes.map((dish) => (
                                        <Checkbox
                                            key={dish}
                                            name={dish}
                                            id={dish}
                                            checked={formData.cateringSelections.main_dishes.includes(dish)}
                                            onChange={() => toggleCateringSelection('main_dishes', dish)}
                                            label={dish}
                                        />
                                    ))}
                            </ExpandableArea>
                            <ExpandableArea key="appetizers" title="Appetizers">
                                {cateringOptions.cuisines
                                    .find((c) => c.name === formData.selectedCuisine)
                                    ?.appetizers.map((appetizer) => (
                                        <Checkbox
                                            key={appetizer}
                                            name={appetizer}
                                            id={appetizer}
                                            checked={formData.cateringSelections.appetizers.includes(appetizer)}
                                            onChange={() => toggleCateringSelection('appetizers', appetizer)}
                                            label={appetizer}
                                        />
                                    ))}

                            </ExpandableArea>

                            <ExpandableArea key="drinks" title="Drinks">
                                {cateringOptions.cuisines
                                    .find((c) => c.name === formData.selectedCuisine)
                                    ?.drinks.map((drink) => (
                                        <Checkbox
                                            key={drink}
                                            name={drink}
                                            id={drink}
                                            checked={formData.cateringSelections.drinks.includes(drink)}
                                            onChange={() => toggleCateringSelection('drinks', drink)}
                                            label={drink}
                                        />
                                    ))}
                            </ExpandableArea>

                            <ExpandableArea key="deserts" title="Deserts">
                                {cateringOptions.cuisines
                                    .find((c) => c.name === formData.selectedCuisine)
                                    ?.desserts.map((dessert) => (
                                        <Checkbox
                                            key={dessert}
                                            name={dessert}
                                            id={dessert}
                                            checked={formData.cateringSelections.desserts.includes(dessert)}
                                            onChange={() => toggleCateringSelection('desserts', dessert)}
                                            label={dessert}
                                        />
                                    ))}
                            </ExpandableArea>
                        </>
                    )}
                </StepContainer>
            );
        }

        if (step === 4) {
            const musicTypes = [
                { name: "By Genre", value: "genre" },
                { name: "By Mood", value: "mood" },
                { name: "By Event Theme", value: "theme" }
            ];
            return (
                <StepContainer>
                    <Select
                        name="musicSelectionMethod"
                        value={formData.musicSelectionMethod as string}
                        options={musicTypes}
                        optionLabelKey="name"
                        optionValueKey="value"
                        label="How would you like to choose the music?"
                        defaultValue="Choose an option"
                        onChange={handleChange}
                    />

                    <ExpandableArea key="availableMusicType" title="Available Options">
                        {formData.musicOptions.length > 0 &&
                            formData.musicOptions.map((option) => (
                                <Checkbox
                                    key={option}
                                    name={option}
                                    id={option}
                                    // checked={formData.cateringSelections.availableMusicType.includes(option)}
                                    // TODO: FIX STATE
                                    onChange={() => toggleCateringSelection('availableMusicType', option)}
                                    label={option}
                                />
                            ))
                        }
                    </ExpandableArea>
                </StepContainer>
            );
        }

        if (step === 5) {
            return (
                <StepContainer>
                    <h3>Entertainment Options</h3>
                    {Object.entries(entertainmentDecorationOptions.entertainment).map(([category, activities]) => (
                        <ExpandableArea key={category} title={category}>
                            {activities.map((activity: string) => (
                                <Checkbox
                                    key={activity}
                                    name={activity}
                                    id={activity}
                                    checked={(formData.selectedEntertainment as string[]).includes(activity)}
                                    onChange={() => toggleCateringSelection('selectedEntertainment', activity)}
                                    label={activity}
                                />
                            ))}
                        </ExpandableArea>
                    ))}

                    <h3>Decoration Options</h3>
                    {Object.entries(entertainmentDecorationOptions.decoration).map(([category, items]) => (
                        <ExpandableArea key={category} title={category}>
                            {items.map((item: string) => (
                                <Checkbox
                                    key={item}
                                    name={item}
                                    id={item}
                                    checked={(formData.selectedDecoration as string[]).includes(item)}
                                    onChange={() => toggleCateringSelection('selectedDecoration', item)}
                                    label={item}
                                />
                            ))}
                        </ExpandableArea>
                    ))}
                </StepContainer>
            );
        }

        if (step === 6) {
            return (
                <StepContainer>
                    <Select
                        name="transportationRequired"
                        value={formData.transportationRequired as string}
                        options={[{ name: "Yes", value: 'yes' }, { name: "No", value: "no" }]}
                        label="Are there any guests requiring transportation?"
                        defaultValue="Choose an option"
                        optionLabelKey="name"
                        optionValueKey="name"
                        onChange={handleChange}
                    />
                </StepContainer>
            );
        }

        if (step === 7) {
            return (
                <StepContainer>
                    <h3>Transportation Details</h3>
                    {transportationTypes.map((type) => (
                        <NumberField
                            key={type}
                            name={type}
                            label={type}
                            value={(formData.transportationDetails as Record<string, number>)[type] || undefined}
                            onChange={(e) =>
                                updateTransportationDetails(type, parseInt(e.target.value) || 0)
                            }
                        />
                    ))}
                </StepContainer>
            );
        }

        if (step === 8) {
            return (
                <StepContainer>
                    <Select
                        name="accommodationRequired"
                        value={formData.accommodationRequired as string}
                        options={[{ name: "Yes", value: 'yes' }, { name: "No", value: "no" }]}
                        label="Are there any guests requiring accommodation?"
                        defaultValue="Choose an option"
                        optionLabelKey="name"
                        optionValueKey="name"
                        onChange={(e) =>
                            setFormData({
                                ...formData,
                                accommodationRequired: e.target.value
                            })
                        }
                    />
                </StepContainer>
            );
        }

        if (step === 9) {
            return (
                <StepContainer>
                    <NumberField
                        name="accommodationAttendees"
                        label="Number of Attendees Requiring Accommodation"
                        value={formData.accommodationAttendees as number || undefined}
                        onChange={handleChange}
                    />

                    <h3>Accommodation Features</h3>
                    {Object.entries(accommodationFeatures.categories).map(([category, features]) => (
                        <ExpandableArea
                            title={category}
                            children={
                                features.map((feature: string) => (
                                    <Checkbox
                                        key={feature}
                                        name={feature}
                                        id={feature}
                                        checked={formData.selectedAccommodationFeatures.includes(feature)}
                                        onChange={() => toggleAccommodationFeature(feature)}
                                        label={feature}
                                    />
                                ))
                            }
                        />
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

    useEffect(() => {
        setCountryList(Country.getAllCountries());
        validateStep(step);
        console.log('FormData Updated:', formData);
    }, [formData]);

    return (
        <FormContainer>
            <StepIndicator>
                {steps.map((s, index) => (
                    <StepItem
                        key={index}
                        status={
                            step === index + 1 ? 'current' :
                                validationErrors.includes(index + 1) ? 'error' :
                                    step > index + 1 ? 'completed' : 'pending'
                        }
                        onClick={() => index + 1 < step ? setStep(index + 1) : null}
                    >
                        {index + 1}. {s.title}
                    </StepItem>
                ))}
            </StepIndicator>
            {renderStep()}
            <ButtonContainer>
                {step > 1 && <button onClick={handlePrev}>Back</button>}
                {step < 10 && <button onClick={handleNext}>Next</button>}
            </ButtonContainer>
        </FormContainer>
    );
};

export default MultiStepForm;