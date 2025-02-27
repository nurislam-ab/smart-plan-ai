import React, { useState, useEffect, useCallback } from 'react';
import styled from 'styled-components';
import { Country, State, City } from 'country-state-city';

import venueFeaturesCategories from './json/venue_features.json';
import cateringOptions from './json/catering_options.json';
import musicOptions from './json/music_options.json';
import entertainmentDecorationOptions from './json/entertainment_decoration.json';
import accommodationFeatures from './json/accommodation_features.json';

// Import SVGs as React Components
import { ReactComponent as AccommodationIcon } from "./icons/Accommodation.svg";
import { ReactComponent as CateringIcon } from "./icons/Catering.svg";
import { ReactComponent as EntertainmentIcon } from "./icons/Entertainment.svg";
import { ReactComponent as EventIcon } from "./icons/Event.svg";
import { ReactComponent as MusicIcon } from "./icons/Music.svg";
import { ReactComponent as SummaryIcon } from "./icons/Summary.svg";
import { ReactComponent as TransportationIcon } from "./icons/Transportation.svg";
import { ReactComponent as VenueIcon } from "./icons/Venue.svg";

import {
  today,
  startOfWeek,
  startOfMonth,
  endOfWeek,
  endOfMonth,
  getLocalTimeZone,
  parseZonedDateTime
} from "@internationalized/date";

import { useLocale, useDateFormatter } from "@react-aria/i18n";
import { ButtonGroup, Button } from '@heroui/button';
import { NumberInput } from "@heroui/number-input";

import { Accordion, AccordionItem, Avatar, Checkbox, DateRangePicker, Radio, RadioGroup, Select, SelectItem, cn } from "@heroui/react";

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

// Define steps with icons
const steps = [
  { title: "Event Details", icon: <EventIcon className="w-6 h-6 text-blue-500" /> },
  { title: "Venue", icon: <VenueIcon className="w-6 h-6 text-green-500" /> },
  { title: "Catering", icon: <CateringIcon className="w-6 h-6 text-yellow-500" /> },
  { title: "Music", icon: <MusicIcon className="w-6 h-6 text-purple-500" /> },
  { title: "Entertainment", icon: <EntertainmentIcon className="w-6 h-6 text-red-500" /> },
  { title: "Transportation", icon: <TransportationIcon className="w-6 h-6 text-indigo-500" /> },
  { title: "Accommodation", icon: <AccommodationIcon className="w-6 h-6 text-pink-500" /> },
  { title: "Summary", icon: <SummaryIcon className="w-6 h-6 text-gray-500" /> },
];


export const options = [
  { key: 'yes', label: 'Yes' },
  { key: 'no', label: 'No' },
]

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

  let [value, setValue] = useState(defaultDate);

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

  const updateSelectionList = (category: string, item: string) => {
    setFormData((prevFormData) => {
      const prevSelections = prevFormData.selections?.[category] || []; // Default to empty array
      const updatedSelections = new Set(prevSelections);

      updatedSelections.has(item) ? updatedSelections.delete(item) : updatedSelections.add(item);

      return {
        ...prevFormData,
        selections: {
          ...prevFormData.selections,
          [category]: Array.from(updatedSelections), // Convert back to an array
        },
      };
    });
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
      <div className="p-4 border rounded-md shadow-md">
        <h3 className="text-xl font-bold mb-4">Summary</h3>

        {/* General Information */}
        <p><strong>Start Datetime:</strong> {formData.startDatetime || "Not provided"}</p>
        <p><strong>End Datetime:</strong> {formData.endDatetime || "Not provided"}</p>
        <p><strong>Number of Guests:</strong> {formData.numberOfGuests || "Not specified"}</p>

        {/* Detailed Guests Breakdown */}
        {formData.defineDetails === "yes" && (
          <div>
            <p><strong>Children:</strong> {formData.numberOfChildren || 0}</p>
            <p><strong>Men:</strong> {formData.numberOfMen || 0}</p>
            <p><strong>Women:</strong> {formData.numberOfWomen || 0}</p>
          </div>
        )}

        {/* Location Information */}
        <p><strong>Country:</strong> {formData.country || "Not specified"}</p>
        <p><strong>State:</strong> {formData.state || "Not specified"}</p>
        <p><strong>City:</strong> {formData.city || "Not specified"}</p>

        {/* Venue & Catering Information */}
        {formData.selectedFeatures.length > 0 && (
          <p><strong>Selected Venue Features:</strong> {formData.selectedFeatures.join(", ")}</p>
        )}
        <p><strong>Selected Cuisine:</strong> {formData.selectedCuisine || "Not selected"}</p>

        {/* Catering Selections */}
        {Object.values(formData.cateringSelections).some(arr => arr.length > 0) && (
          <>
            <p><strong>Catering Selections:</strong></p>
            <ul className="list-disc list-inside">
              {Object.entries(formData.cateringSelections).map(([category, items]) =>
                items.length > 0 && <li key={category}><strong>{category.replace("_", " ")}:</strong> {items.join(", ")}</li>
              )}
            </ul>
          </>
        )}

        {/* Music Selections */}
        <p><strong>Music Selection Method:</strong> {formData.musicSelectionMethod || "Not selected"}</p>
        {formData.musicOptions.length > 0 && (
          <p><strong>Selected Music Options:</strong> {formData.musicOptions.join(", ")}</p>
        )}

        {/* Entertainment & Decoration */}
        {formData.selectedEntertainment.length > 0 && (
          <p><strong>Selected Entertainment:</strong> {formData.selectedEntertainment.join(", ")}</p>
        )}
        {formData.selectedDecoration.length > 0 && (
          <p><strong>Selected Decoration:</strong> {formData.selectedDecoration.join(", ")}</p>
        )}

        {/* Transportation Details */}
        <p><strong>Transportation Required:</strong> {formData.transportationRequired || "Not specified"}</p>
        {formData.transportationRequired === "yes" && (
          <ul className="list-disc list-inside">
            {Object.entries(formData.transportationDetails).map(([type, count]) =>
              count > 0 && <li key={type}><strong>{type}:</strong> {count}</li>
            )}
          </ul>
        )}

        {/* Accommodation Details */}
        <p><strong>Accommodation Required:</strong> {formData.accommodationRequired || "Not specified"}</p>
        {formData.accommodationRequired === "yes" && (
          <div>
            <p><strong>Number of Attendees:</strong> {formData.accommodationAttendees || "Not specified"}</p>
            {formData.selectedAccommodationFeatures.length > 0 && (
              <p><strong>Selected Accommodation Features:</strong> {formData.selectedAccommodationFeatures.join(", ")}</p>
            )}
          </div>
        )}
      </div>
    );
  };

  // Function to get the selected music category dynamically
  const getSelectedMusicOptions = () => {
    return musicOptions[formData.musicSelectionMethod] || [];
  };

  // Handle music selection change
  const handleMusicSelectionChange = useCallback((selectedKeys) => {
    const selectedMethod = Array.from(selectedKeys)[0];

    console.log("Selected Music Method:", selectedMethod);

    setFormData((prevFormData) => ({
      ...prevFormData,
      musicSelectionMethod: selectedMethod,
      musicOptions: [] // Reset previous options when changing category
    }));
  }, []);

  const renderStep = () => {
    if (step === 1) {
      const defineDetailsOptions = [
        { key: "yes", label: "Yes" },
        { key: "no", label: "No" }
      ];

      return (
        <StepContainer>
          <div className="w-full max-w-xl flex flex-row gap-4"></div>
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
              visibleMonths={2}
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

          <div className="flex w-full flex-wrap md:flex-nowrap gap-4">
            <NumberInput
              aria-label="Guests"
              placeholder="Enter the amount"
              variant="bordered"
              name="numberOfGuests"
              value={formData.numberOfGuests}
              // onChange={(e) => {
              //   // const inputValue = e.target.value.trim();
              //   // const numericValue = inputValue === "" ? undefined : parseInt(inputValue, 10);
              //   const numericValue = e.target.value ? parseInt(e.target.value, 10) : 0;

              //   setFormData((prevFormData) => ({
              //     ...prevFormData,
              //     numberOfGuests: numericValue
              //   }));
              // }}
              onChange={(e) => setFormData({ ...formData, numberOfMen: parseInt(e.target.value) || 0 })}
            />

            <Select
              label="Would you like to define how many children, men, women?"
              placeholder="Select an option"
              selectedKeys={[formData.defineDetails]} // Hero UI requires an array
              onSelectionChange={(selectedKeys) => {
                const selectedValue = Array.from(selectedKeys)[0];

                console.log("Define Details Selection:", selectedValue); // Debugging log

                setFormData((prevFormData) => ({
                  ...prevFormData,
                  defineDetails: selectedValue
                }));
              }}
            >
              {defineDetailsOptions.map((option) => (
                <SelectItem key={option.key} value={option.key}>
                  {option.label}
                </SelectItem>
              ))}
            </Select>

            {formData.defineDetails === "yes" && (
              <>
                <NumberInput
                  name="numberOfChildren"
                  label="Number of Children:"
                  value={formData.numberOfChildren ?? 0}
                  onChange={(e) => {
                    const inputValue = e.target.value.trim();
                    const numericValue = inputValue === "" ? undefined : parseInt(inputValue, 10);

                    setFormData((prevFormData) => ({
                      ...prevFormData,
                      numberOfChildren: numericValue
                    }));
                  }}
                />

                <NumberInput
                  name="numberOfMen"
                  label="Number of Men:"
                  value={formData.numberOfMen || ""}
                  onChange={(e) => {
                    const inputValue = e.target.value.trim();
                    const numericValue = inputValue === "" ? undefined : parseInt(inputValue, 10);

                    setFormData((prevFormData) => ({
                      ...prevFormData,
                      numberOfMen: numericValue
                    }));
                  }}
                />

                <NumberInput
                  name="numberOfWomen"
                  label="Number of Women:"
                  value={formData.numberOfWomen || ""}
                  onChange={(e) => {
                    const inputValue = e.target.value.trim();
                    const numericValue = inputValue === "" ? undefined : parseInt(inputValue, 10);

                    setFormData((prevFormData) => ({
                      ...prevFormData,
                      numberOfWomen: numericValue
                    }));
                  }}
                />
              </>
            )}

          </div>
        </StepContainer>
      );
    }

    if (step === 2) {
      return (
        <StepContainer>
          <Select
            className="max-w-xs"
            label="Country"
            placeholder="Select a country"
            selectedKeys={[formData.country]}
            onSelectionChange={(selectedKeys) => {
              const selectedCountry = Array.from(selectedKeys)[0];

              console.log('Selected Country:', selectedCountry);

              setFormData((prevFormData) => ({
                ...prevFormData,
                country: selectedCountry, // Save selected country
                state: '',
                city: ''
              }));

              // Fetch states for the selected country
              const countryObj = Country.getCountryByCode(selectedCountry);
              if (countryObj) {
                setStateList(State.getStatesOfCountry(countryObj.isoCode));
                setCityList([]); // Reset cities when a new country is selected
              }
            }}
          >
            {countryList.map((country) => (
              <SelectItem key={country.isoCode} value={country.isoCode}>{country.name}</SelectItem>
            ))}
          </Select>

          {stateList.length > 0 && (
            <Select
              className="max-w-xs"
              label="State/Province"
              placeholder="Select a state"
              selectedKeys={[formData.state]} // Ensures correct format
              onSelectionChange={(selectedKeys) => {
                const selectedState = Array.from(selectedKeys)[0];

                console.log("Selected State:", selectedState); // Debugging

                setFormData((prevFormData) => ({
                  ...prevFormData,
                  state: selectedState,
                  city: ''
                }));

                // Fetch cities for the selected state
                const stateObj = State.getStateByCodeAndCountry(selectedState, formData.country);
                if (stateObj) {
                  setCityList(City.getCitiesOfState(stateObj.countryCode, stateObj.isoCode));
                }
              }}
            >
              {stateList.map((province) => (
                <SelectItem key={province.isoCode} value={province.isoCode}>
                  {province.name}
                </SelectItem>
              ))}
            </Select>
          )}

          {cityList.length > 0 && (
            <Select
              className="max-w-xs"
              label="City"
              placeholder="Select a city"
              selectedKeys={[formData.city]}
              onSelectionChange={(selectedKeys) => {
                const selectedCity = Array.from(selectedKeys)[0];

                console.log("Selected City:", selectedCity); // Debugging log

                setFormData((prevFormData) => ({
                  ...prevFormData,
                  city: selectedCity
                }));
              }}
            >
              {cityList.map((city) => (
                <SelectItem key={city.isoCode} value={city.isoCode}>
                  {city.name}
                </SelectItem>
              ))}
            </Select>
          )}

          <div>
            <h3 className="block">
              Venue Features:
            </h3>

            <Accordion
              selectionMode="multiple"
            >
              {Object.entries(venueFeaturesCategories).map(([category, features], index) => (
                <AccordionItem
                  key={index}
                  aria-label="Aria Label"
                  startContent={
                    <Avatar
                      isBordered
                      color="primary"
                      radius="lg"
                      src="https://i.pravatar.cc/150?u=a042581f4e29026024d"
                    />
                  }
                  subtitle="4 unread messages"
                  title={category}
                >
                  {features.map((feature) => (
                    <Checkbox
                      key={feature}
                      name={feature}
                      id={feature}
                      color="secondary"
                      checked={(formData.selectedFeatures as string[]).includes(feature)}
                      onChange={() => {
                        const updatedFeatures = formData.selectedFeatures.includes(feature)
                          ? formData.selectedFeatures.filter((f) => f !== feature)
                          : [...formData.selectedFeatures, feature];
                        setFormData({ ...formData, selectedFeatures: updatedFeatures });
                      }}
                    >{feature}</Checkbox>
                  ))}
                </AccordionItem>
              ))}
            </Accordion>

          </div>
        </StepContainer>
      );
    }

    if (step === 3) {
      return (
        <StepContainer>
          <Select
            className="max-w-xs"
            label="Cuisine"
            placeholder="Select a cuisine"
            selectedKeys={[formData.selectedCuisine]} // Ensuring correct format for Hero UI
            onSelectionChange={(selectedKeys) => {
              const selectedCuisine = Array.from(selectedKeys)[0];

              console.log("Selected Cuisine:", selectedCuisine); // Debugging log

              setFormData((prevFormData) => ({
                ...prevFormData,
                selectedCuisine
              }));
            }}
          >
            {cateringOptions.cuisines.map((cuisine) => (
              <SelectItem key={cuisine.name} value={cuisine.name}>
                {cuisine.name}
              </SelectItem>
            ))}
          </Select>

          {formData.selectedCuisine && (
            <Accordion selectionMode="multiple">
              {[
                { key: "main_dishes", title: "Main Dishes", items: "main_dishes" },
                { key: "appetizers", title: "Appetizers", items: "appetizers" },
                { key: "drinks", title: "Drinks", items: "drinks" },
                { key: "desserts", title: "Desserts", items: "desserts" }
              ].map(({ key, title, items }) => {
                const selectedCuisine = cateringOptions.cuisines.find((c) => c.name === formData.selectedCuisine);
                const itemList = selectedCuisine?.[items] || [];

                return (
                  <AccordionItem key={key} title={title}>
                    {itemList.map((item) => (
                      <Checkbox
                        key={item}
                        name={item}
                        id={item}
                        color='secondary'
                        checked={formData.cateringSelections[items].includes(item)}
                        onChange={() => toggleCateringSelection(items, item)}
                      >
                        {item}
                      </Checkbox>
                    ))}
                  </AccordionItem>
                );
              })}
            </Accordion>
          )}


        </StepContainer>
      );
    }

    if (step === 4) {
      const musicTypes = [
        { name: "By Genre", value: "genres" },
        { name: "By Mood", value: "moods" },
        { name: "By Event Theme", value: "themes" }
      ];

      return (
        <StepContainer>
          {/* Hero UI Select Component */}
          <Select
            className="max-w-xs"
            label="How would you like to choose the music?"
            placeholder="Choose an option"
            selectedKeys={[formData.musicSelectionMethod]}
            onSelectionChange={handleMusicSelectionChange}
          >
            {musicTypes.map((type) => (
              <SelectItem key={type.value} value={type.value}>
                {type.name}
              </SelectItem>
            ))}
          </Select>

          {/* Dynamically Load Available Music Options */}
          {getSelectedMusicOptions().length > 0 && (
            // <Accordion selectionMode="multiple">
            //   <AccordionItem key="availableMusicType" title="Available Options">
            <>
              {getSelectedMusicOptions().map((option) => (
                <Checkbox
                  key={option}
                  name={option}
                  id={option}
                  color="secondary"
                  // checked={formData.cateringSelections.availableMusicType?.includes(option) || false}
                  onChange={() => updateSelectionList("availableMusicType", option)}

                >{option}</Checkbox>
              ))}
            </>

            //   </AccordionItem>
            // </Accordion>
          )}
        </StepContainer>
      );
    }

    if (step === 5) {
      return (
        <StepContainer>
          <h3>Entertainment Options</h3>
          <Accordion>
            {Object.entries(entertainmentDecorationOptions.entertainment).map(([category, activities]) => (
              <AccordionItem key={category} title={category}>
                {activities.map((activity: string) => (
                  <Checkbox
                    key={activity}
                    name={activity}
                    id={activity}
                    // checked={formData.selectedEntertainment?.includes(activity) || false}
                    onChange={() => updateSelectionList("selectedEntertainment", activity)}
                  >{activity}</Checkbox>
                ))}
              </AccordionItem>
            ))}
          </Accordion>

          <h3>Decoration Options</h3>
          <Accordion>
            {Object.entries(entertainmentDecorationOptions.decoration).map(([category, items]) => (
              <AccordionItem key={category} title={category}>
                <div className="flex flex-col gap-2 p-2">
                  {items.map((item: string) => (
                    <Checkbox
                      key={item}
                      name={item}
                      id={item}
                      // checked={formData.selectedDecoration?.includes(item) || false}
                      onChange={() => updateSelectionList("selectedDecoration", item)}
                    >
                      {item}
                    </Checkbox>
                  ))}
                </div>
              </AccordionItem>
            ))}
          </Accordion>

        </StepContainer>
      );
    }

    if (step === 6) {
      const transportationOptions = [
        { name: "Yes", value: "yes" },
        { name: "No", value: "no" }
      ];

      return (
        <StepContainer>
          <Select
            label="Are there any guests requiring transportation?"
            placeholder="Choose an option"
            selectedKeys={[formData.transportationRequired]}
            onSelectionChange={(selectedKeys) => {
              const selectedValue = Array.from(selectedKeys)[0];

              console.log("Transportation Required:", selectedValue);

              setFormData((prevFormData) => ({
                ...prevFormData,
                transportationRequired: selectedValue,
                transportationDetails: selectedValue === "no" ? {} : prevFormData.transportationDetails // Reset details if "No"
              }));
            }}
          >
            {transportationOptions.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                {option.name}
              </SelectItem>
            ))}
          </Select>

          {/* Conditional Rendering: Show Transportation Details Only if "Yes" is Selected */}
          {formData.transportationRequired === "yes" && (
            <>
              <h3>Transportation Details</h3>
              {transportationTypes.map((type) => (
                <NumberInput
                  key={type}
                  name={type}
                  label={type}
                  value={formData.transportationDetails?.[type] || ""}
                  onChange={(e) => {
                    const inputValue = e.target.value.trim(); // Trim whitespace
                    const numericValue = inputValue === "" ? undefined : parseInt(inputValue, 10); // Keep empty instead of forcing 0

                    updateTransportationDetails(type, numericValue);
                  }}
                />
              ))}
            </>
          )}


        </StepContainer>
      );
    }

    if (step === 7) {
      const accommodationOptions = [
        { name: "Yes", value: "yes" },
        { name: "No", value: "no" }
      ];

      return (
        <StepContainer>
          <Select
            label="Are there any guests requiring accommodation?"
            placeholder="Choose an option"
            selectedKeys={[formData.accommodationRequired]} // Hero UI requires an array
            onSelectionChange={(selectedKeys) => {
              const selectedValue = Array.from(selectedKeys)[0];

              console.log("Accommodation Required:", selectedValue); // Debugging log

              setFormData((prevFormData) => ({
                ...prevFormData,
                accommodationRequired: selectedValue
              }));
            }}
          >
            {accommodationOptions.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                {option.name}
              </SelectItem>
            ))}
          </Select>

          {formData.accommodationRequired === "yes" && (
            <>
              {/* Number Input for Attendees Requiring Accommodation */}
              <NumberInput
                name="accommodationAttendees"
                label="Number of Attendees Requiring Accommodation"
                value={formData.accommodationAttendees || ""}
                onChange={(e) => {
                  const inputValue = e.target.value.trim();
                  const numericValue = inputValue === "" ? undefined : parseInt(inputValue, 10);
                  setFormData((prevFormData) => ({
                    ...prevFormData,
                    accommodationAttendees: numericValue
                  }));
                }}
              />

              {/* Accommodation Features Section */}
              <h3>Accommodation Features</h3>
              <Accordion selectionMode="multiple">
                {Object.entries(accommodationFeatures.categories).map(([category, features]) => (
                  <AccordionItem key={category} title={category}>
                    {features.map((feature: string) => (
                      <Checkbox
                        key={feature}
                        name={feature}
                        id={feature}
                        checked={formData.selectedAccommodationFeatures?.includes(feature) || false}
                        onChange={() => updateSelectionList("selectedAccommodationFeatures", feature)}
                      >{feature}</Checkbox>
                    ))}
                  </AccordionItem>
                ))}
              </Accordion>
            </>
          )}
        </StepContainer>
      );
    }

    if (step === 8) {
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
        {step < 9 && <button onClick={handleNext}>Next</button>}
      </ButtonContainer>
    </FormContainer>
  );
};

export default MultiStepForm;