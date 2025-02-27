import React, { useState, useEffect, useCallback } from 'react';
import styled from 'styled-components';
import { Country, State, City } from 'country-state-city';

import venueFeaturesCategories from './json/venue_features.json';
import cateringOptions from './json/catering_options.json';
import musicOptions from './json/music_options.json';
import entertainmentDecorationOptions from './json/entertainment_decoration.json';
import accommodationFeatures from './json/accommodation_features.json';

// Import SVGs as React Components
import AccommodationIcon from "./icons/Accommodation.svg";
import CateringIcon from "./icons/Catering.svg";
import EntertainmentIcon from "./icons/Entertainment.svg";
import EventIcon from "./icons/Event.svg";
import MusicIcon from "./icons/Music.svg";
import SummaryIcon from "./icons/Summary.svg";
import TransportationIcon from "./icons/Transportation.svg";
import VenueIcon from "./icons/Venue.svg";

// import {
//   today,
//   startOfWeek,
//   startOfMonth,
//   endOfWeek,
//   endOfMonth,
//   getLocalTimeZone,
//   parseZonedDateTime
// } from "@internationalized/date";

// import { useLocale, useDateFormatter } from "@react-aria/i18n";
// import { ButtonGroup, Button } from '@heroui/button';
import { NumberInput } from "@heroui/number-input";
import { useDateFormatter } from "@react-aria/i18n";

import { Accordion, AccordionItem, Avatar, Checkbox, DatePicker, DateRangePicker, Radio, RadioGroup, Select, SelectItem, Tab, Tabs, cn } from "@heroui/react";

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

// const StepIndicator = styled.div`
//     display: flex;
//     justify-content: space-between;
//     margin-bottom: 20px;
// `;

// const StepItem = styled.div`
//     flex: 1;
//     padding: 10px;
//     text-align: center;
//     font-weight: bold;
//     cursor: pointer;
//     border-bottom: 3px solid;
//     ${({ status }) =>
//     status === 'current' ? 'color: blue; border-color: blue;' :
//       status === 'completed' ? 'color: green; border-color: green;' :
//         status === 'error' ? 'color: red; border-color: red;' :
//           'color: gray; border-color: gray;'}
// `;


// Define steps with icons

const steps = [
  { key: "event", title: "Event Details", icon: <EventIcon className="w-6 h-6 fill-current" /> },
  { key: "venue", title: "Venue", icon: <VenueIcon className="w-6 h-6 fill-current" /> },
  { key: "catering", title: "Catering", icon: <CateringIcon className="w-6 h-6 fill-current" /> },
  { key: "music", title: "Music", icon: <MusicIcon className="w-6 h-6 fill-current" /> },
  { key: "entertainment", title: "Entertainment", icon: <EntertainmentIcon className="w-6 h-6 fill-current" /> },
  { key: "transportation", title: "Transportation", icon: <TransportationIcon className="w-6 h-6 fill-current" /> },
  { key: "accommodation", title: "Accommodation", icon: <AccommodationIcon className="w-6 h-6 fill-current" /> },
  { key: "summary", title: "Summary", icon: <SummaryIcon className="w-6 h-6 fill-current" /> },
];


export const options = [
  { key: 'yes', label: 'Yes' },
  { key: 'no', label: 'No' },
]

import { DateValue, now, getLocalTimeZone } from "@internationalized/date";
import { useNavigate } from 'react-router-dom';

interface CateringSelections {
  main_dishes: string[];
  appetizers: string[];
  drinks: string[];
  desserts: string[];
}

interface TransportationDetails {
  [key: string]: number;
}

interface FormData {
  startDatetime: DateValue; // ✅ Uses DateValue for Hero UI DatePicker
  endDatetime?: DateValue; // ✅ Optional if not needed
  numberOfGuests: number;
  defineDetails: "yes" | "no";
  numberOfChildren: number;
  numberOfMen: number;
  numberOfWomen: number;
  country: string;
  state: string;
  city: string;
  selectedFeatures: string[];
  selectedCuisine: string;
  cateringSelections: CateringSelections;
  musicSelectionMethod: string;
  musicOptions: string[];
  selectedEntertainment: string[];
  selectedDecoration: string[];
  transportationRequired: "yes" | "no" | "";
  transportationDetails: TransportationDetails;
  accommodationRequired: "yes" | "no" | "";
  accommodationAttendees: number;
  selectedAccommodationFeatures: string[];
}

const defaultFormData: FormData = {
  startDatetime: now(getLocalTimeZone()), // ✅ Default to today's date
  endDatetime: undefined, // ✅ If you need end datetime later
  numberOfGuests: 0,
  defineDetails: "no",
  numberOfChildren: 0,
  numberOfMen: 0,
  numberOfWomen: 0,
  country: "",
  state: "",
  city: "",
  selectedFeatures: [],
  selectedCuisine: "",
  cateringSelections: {
    main_dishes: [],
    appetizers: [],
    drinks: [],
    desserts: [],
  },
  musicSelectionMethod: "",
  musicOptions: [],
  selectedEntertainment: [],
  selectedDecoration: [],
  transportationRequired: "",
  transportationDetails: {},
  accommodationRequired: "",
  accommodationAttendees: 0,
  selectedAccommodationFeatures: [],
};

const MultiStepForm: React.FC = () => {
  const [step, setStep] = useState(steps[0].key);

  const [formData, setFormData] = useState<FormData>(defaultFormData);

  const [countryList, setCountryList] = useState<Country[]>([]);
  const [stateList, setStateList] = useState<State[]>([]);
  const [cityList, setCityList] = useState<City[]>([]);
  const [validationErrors, setValidationErrors] = useState<number[]>([]);

  const transportationTypes = ["Bus", "Van", "Car", "Shuttle", "Train", "Airplane"];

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

  // const updateSelectionList = (category: string, item: string) => {
  //   setFormData((prevFormData) => {
  //     const prevSelections = prevFormData.selections?.[category] || []; // Default to empty array
  //     const updatedSelections = new Set(prevSelections);

  //     updatedSelections.has(item) ? updatedSelections.delete(item) : updatedSelections.add(item);

  //     return {
  //       ...prevFormData,
  //       selections: {
  //         ...prevFormData.selections,
  //         [category]: Array.from(updatedSelections), // Convert back to an array
  //       },
  //     };
  //   });
  // };

  const updateSelectionList = (category: keyof FormData, item: string) => {
    setFormData((prevFormData) => ({
      ...prevFormData,
      [category]: prevFormData[category].includes(item)
        ? prevFormData[category].filter((i: string) => i !== item)
        : [...prevFormData[category], item], // ✅ Keeps all previous selections
    }));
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

  const navigate = useNavigate();

  const handleSubmit = () => {
    navigate("/results"); // ✅ Redirect to the results page
  };


  const formatter = useDateFormatter({ dateStyle: "full", timeStyle: "short" });


  const renderSummary = () => {
    return (
      <div className="p-4 border rounded-md shadow-md">
        <h3 className="text-xl font-bold mb-4">Summary</h3>

        {/* General Information */}
        <p><strong>Start Datetime:</strong> {formData.startDatetime ? formatter.format(formData.startDatetime.toDate(getLocalTimeZone())) : "Not provided"}</p>
        {formData.endDatetime && (
          <p><strong>End Datetime:</strong> {formatter.format(formData.endDatetime.toDate(getLocalTimeZone()))}</p>
        )}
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

  const renderStep = (step) => {
    if (step === "event") {
      const defineDetailsOptions = [
        { key: "yes", label: "Yes" },
        { key: "no", label: "No" }
      ];

      return (
        <StepContainer>
          <div className="flex w-full flex-wrap md:flex-nowrap gap-4">
            <DatePicker
              hideTimeZone
              showMonthAndYearPickers
              showTime // ✅ Enables time selection
              label="Event Date & Time"
              variant="bordered"
              value={formData.startDatetime}
              onChange={(date) => setFormData({ ...formData, startDatetime: date })}
            />

            <NumberInput
              aria-label="Guests"
              placeholder="Enter the amount"
              variant="bordered"
              name="numberOfGuests"
              value={formData.numberOfGuests}
              onChange={(e) => setFormData({ ...formData, numberOfGuests: parseInt(e.target.value) || 0 })}
            />
          </div>

          <div className="flex w-full flex-wrap md:flex-nowrap gap-4">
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
          </div>

          <div className="w-full max-w-xl flex flex-row gap-4">
            {formData.defineDetails === "yes" && (
              <>
                <NumberInput
                  name="numberOfChildren"
                  label="Number of Children:"
                  value={formData.numberOfChildren}
                  onChange={(e) => setFormData({ ...formData, numberOfChildren: parseInt(e.target.value) || 0 })}
                />

                <NumberInput
                  name="numberOfMen"
                  label="Number of Men:"
                  value={formData.numberOfMen}
                  onChange={(e) => setFormData({ ...formData, numberOfMen: parseInt(e.target.value) || 0 })}
                />

                <NumberInput
                  name="numberOfWomen"
                  label="Number of Women:"
                  value={formData.numberOfWomen}
                  onChange={(e) => setFormData({ ...formData, numberOfWomen: parseInt(e.target.value) || 0 })}
                />
              </>
            )}

          </div>
        </StepContainer>
      );
    }

    if (step === "venue") {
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

            <Accordion selectionMode="multiple">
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
                      isSelected={formData.selectedFeatures.includes(feature)}
                      onChange={() => {
                        setFormData((prevFormData) => {
                          const updatedFeatures = prevFormData.selectedFeatures.includes(feature)
                            ? prevFormData.selectedFeatures.filter((f) => f !== feature)
                            : [...prevFormData.selectedFeatures, feature];

                          return {
                            ...prevFormData,
                            selectedFeatures: updatedFeatures, // ✅ Ensures checkbox states persist
                          };
                        });
                      }}
                    >
                      {feature}
                    </Checkbox>
                  ))}
                </AccordionItem>
              ))}
            </Accordion>

          </div>
        </StepContainer>
      );
    }

    if (step === "catering") {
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
                const options = selectedCuisine?.[items] || [];

                return (
                  <AccordionItem key={key} title={title}>
                    {options.map((option) => (
                      <Checkbox
                        key={option}
                        name={option}
                        id={option}
                        color="secondary"
                        isSelected={formData.cateringSelections[items].includes(option)}
                        onChange={() => {
                          setFormData((prevFormData) => {
                            const updatedSelections = prevFormData.cateringSelections[items].includes(option)
                              ? prevFormData.cateringSelections[items].filter((f) => f !== option)
                              : [...prevFormData.cateringSelections[items], option];

                            return {
                              ...prevFormData,
                              cateringSelections: {
                                ...prevFormData.cateringSelections,
                                [items]: updatedSelections, // ✅ Correctly updates nested state
                              },
                            };
                          });
                        }}
                      >
                        {option}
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

    if (step === "music") {
      const musicTypes = [
        { name: "By Genre", value: "genres" },
        { name: "By Mood", value: "moods" },
        { name: "By Event Theme", value: "themes" }
      ];

      return (
        <StepContainer>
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
            <>
              {getSelectedMusicOptions().map((option) => (
                <Checkbox
                  key={option}
                  name={option}
                  id={option}
                  color="secondary"
                  isSelected={formData.musicOptions.includes(option)} // ✅ Proper state tracking
                  onChange={() => {
                    setFormData((prevFormData) => {
                      const updatedMusicOptions = prevFormData.musicOptions.includes(option)
                        ? prevFormData.musicOptions.filter((o) => o !== option) // Remove if already selected
                        : [...prevFormData.musicOptions, option]; // Add if not selected

                      return {
                        ...prevFormData,
                        musicOptions: updatedMusicOptions, // ✅ Updates state properly
                      };
                    });
                  }}
                >
                  {option}
                </Checkbox>
              ))}
            </>
          )}
        </StepContainer>
      );
    }

    if (step === "entertainment") {
      return (
        <StepContainer>
          <h3>Entertainment Options</h3>
          <Accordion selectionMode="multiple">
            {Object.entries(entertainmentDecorationOptions.entertainment).map(([category, activities]) => (
              <AccordionItem key={category} title={category}>
                {activities.map((activity: string) => (
                  <Checkbox
                    key={activity}
                    name={activity}
                    id={activity}
                    color="secondary"
                    isSelected={formData.selectedEntertainment.includes(activity)} // ✅ Ensures checkbox state is tracked
                    onChange={() => {
                      setFormData((prevFormData) => {
                        const updatedEntertainment = prevFormData.selectedEntertainment.includes(activity)
                          ? prevFormData.selectedEntertainment.filter((item) => item !== activity) // ✅ Remove if exists
                          : [...prevFormData.selectedEntertainment, activity]; // ✅ Add if not exists

                        return {
                          ...prevFormData,
                          selectedEntertainment: updatedEntertainment, // ✅ Ensures state persists
                        };
                      });
                    }}
                  >
                    {activity}
                  </Checkbox>
                ))}
              </AccordionItem>
            ))}
          </Accordion>


          <h3>Decoration Options</h3>
          <Accordion selectionMode="multiple">
            {Object.entries(entertainmentDecorationOptions.decoration).map(([category, items]) => (
              <AccordionItem key={category} title={category}>
                <div className="flex flex-col gap-2 p-2">
                  {items.map((item: string) => (
                    <Checkbox
                      key={item}
                      name={item}
                      id={item}
                      color="secondary"
                      isSelected={formData.selectedDecoration.includes(item)} // ✅ Ensures checkbox state is stored
                      onChange={() => {
                        setFormData((prevFormData) => {
                          const updatedDecoration = prevFormData.selectedDecoration.includes(item)
                            ? prevFormData.selectedDecoration.filter((decor) => decor !== item) // ✅ Remove if exists
                            : [...prevFormData.selectedDecoration, item]; // ✅ Add if not exists

                          return {
                            ...prevFormData,
                            selectedDecoration: updatedDecoration, // ✅ Ensures state persists
                          };
                        });
                      }}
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

    if (step === "transportation") {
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

    if (step === "accommodation") {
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
                        color="secondary"
                        isSelected={formData.selectedAccommodationFeatures.includes(feature)} // ✅ Ensures checkbox state is stored
                        onChange={() => {
                          setFormData((prevFormData) => {
                            const updatedFeatures = prevFormData.selectedAccommodationFeatures.includes(feature)
                              ? prevFormData.selectedAccommodationFeatures.filter((f) => f !== feature) // ✅ Remove if exists
                              : [...prevFormData.selectedAccommodationFeatures, feature]; // ✅ Add if not exists

                            return {
                              ...prevFormData,
                              selectedAccommodationFeatures: updatedFeatures, // ✅ Ensures state persists
                            };
                          });
                        }}
                      >
                        {feature}
                      </Checkbox>
                    ))}
                  </AccordionItem>
                ))}
              </Accordion>

            </>
          )}
        </StepContainer>
      );
    }

    if (step === "summary") {
      return (
        <StepContainer>
          {renderSummary()}
          <button onClick={handleSubmit}>Submit</button>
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
      <Tabs selectedKey={step} onSelectionChange={setStep} variant="bordered" color="secondary">
        {steps.map((s) => (
          <Tab
            key={s.key}
            title={
              <div className="flex items-center space-x-2">
                {s.icon}
                <span>{s.title}</span>
              </div>
            }
          />
        ))}
      </Tabs>

      <div className="mt-4">{renderStep(step)}</div>
      <ButtonContainer>
        {steps.findIndex((s) => s.key === step) > 0 && (
          <button onClick={() => setStep(steps[steps.findIndex((s) => s.key === step) - 1].key)}>
            Back
          </button>
        )}
        {steps.findIndex((s) => s.key === step) < steps.length - 1 && (
          <button onClick={() => setStep(steps[steps.findIndex((s) => s.key === step) + 1].key)}>
            Next
          </button>
        )}
      </ButtonContainer>
    </FormContainer>
  );
};

export default MultiStepForm;