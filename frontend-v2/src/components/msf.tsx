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



import React from "react";
import {DateRangePicker, Radio, RadioGroup, Button, ButtonGroup, cn} from "@heroui/react";
import {
  today,
  startOfWeek,
  startOfMonth,
  endOfWeek,
  endOfMonth,
  getLocalTimeZone,
} from "@internationalized/date";
import {useLocale, useDateFormatter} from "@react-aria/i18n";

export default function App() {
  let defaultDate = {
    start: today(getLocalTimeZone()),
    end: today(getLocalTimeZone()).add({days: 7}),
  };
  let [value, setValue] = React.useState(defaultDate);

  let {locale} = useLocale();
  let formatter = useDateFormatter({dateStyle: "full"});
  let now = today(getLocalTimeZone());
  let nextWeek = {
    start: startOfWeek(now.add({weeks: 1}), locale),
    end: endOfWeek(now.add({weeks: 1}), locale),
  };
  let nextMonth = {
    start: startOfMonth(now.add({months: 1})),
    end: endOfMonth(now.add({months: 1})),
  };

  const CustomRadio = (props) => {
    const {children, ...otherProps} = props;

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

  return (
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
                  end: now.add({days: 7}),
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
          onFocusChange: (val) => setValue({...value, start: val}),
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
  );
}






import { Tabs, Tab } from "@heroui/react"; // Import Hero UI Tabs

// Icons for Tabs
const EventIcon = (props) => (
  <svg aria-hidden="true" fill="none" focusable="false" height="24" viewBox="0 0 24 24" width="24" {...props}>
    <path d="M2 7.81V16.19C2 19.83 4.17 22 7.81 22H16.19C19.83 22 22 19.83 22 16.19V7.81C22 4.17 19.83 2 16.19 2H7.81C4.17 2 2 4.17 2 7.81Z" fill="currentColor" />
  </svg>
);

const LocationIcon = (props) => (
  <svg aria-hidden="true" fill="none" focusable="false" height="24" viewBox="0 0 24 24" width="24" {...props}>
    <path d="M12 2C8.14 2 5 5.14 5 9C5 13.6 12 21 12 21C12 21 19 13.6 19 9C19 5.14 15.86 2 12 2ZM12 11C10.34 11 9 9.66 9 8C9 6.34 10.34 5 12 5C13.66 5 15 6.34 15 8C15 9.66 13.66 11 12 11Z" fill="currentColor" />
  </svg>
);

const CateringIcon = (props) => (
  <svg aria-hidden="true" fill="none" focusable="false" height="24" viewBox="0 0 24 24" width="24" {...props}>
    <path d="M2 7.81V16.19C2 19.83 4.17 22 7.81 22H16.19C19.83 22 22 19.83 22 16.19V7.81C22 4.17 19.83 2 16.19 2H7.81C4.17 2 2 4.17 2 7.81Z" fill="currentColor" />
  </svg>
);

// Define steps with icons
const steps = [
  { title: "Event Details", icon: <EventIcon /> },
  { title: "Location", icon: <LocationIcon /> },
  { title: "Catering", icon: <CateringIcon /> },
  { title: "Music", icon: <MusicIcon /> },
  { title: "Entertainment & Decor", icon: <GalleryIcon /> },
  { title: "Transportation", icon: <VideoIcon /> },
  { title: "Accommodation", icon: <EventIcon /> },
  { title: "Summary", icon: <GalleryIcon /> },
];

const MultiStepForm: React.FC = () => {
  const [step, setStep] = useState(0); // Hero UI Tabs use 0-based index

  return (
    <FormContainer>
      {/* Hero UI Tabs for Step Navigation */}
      <Tabs selectedIndex={step} onChange={setStep} variant="bordered" color="primary">
        {steps.map((s, index) => (
          <Tab
            key={index}
            title={
              <div className="flex items-center space-x-2">
                {s.icon}
                <span>{s.title}</span>
              </div>
            }
          />
        ))}
      </Tabs>

      {/* Render the Current Step */}
      {renderStep()}

      {/* Navigation Buttons */}
      <ButtonContainer className="flex justify-between mt-4">
        {step > 0 && <button onClick={() => setStep(step - 1)}>Back</button>}
        {step < steps.length - 1 && <button onClick={() => setStep(step + 1)}>Next</button>}
      </ButtonContainer>
    </FormContainer>
  );
};

export default MultiStepForm;


