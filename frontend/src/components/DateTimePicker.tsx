// import React, { useState } from 'react';
// import { DateRange } from 'react-date-range';
// import styled from 'styled-components';
// import 'react-date-range/dist/styles.css'; // Main style file
// import 'react-date-range/dist/theme/default.css'; // Theme styles

// const DateTimePickerContainer = styled.div`
//   width: 100%;
//   max-width: 700px;
//   margin: 0 auto;
//   padding: 24px;
//   background: white;
//   border-radius: 16px;
//   box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
// `;

// const TimePicker = styled.div`
//   display: flex;
//   justify-content: space-between;
//   margin-top: 16px;

//   label {
//     display: flex;
//     flex-direction: column;
//     align-items: center;
//     font-size: 14px;
//     color: #6A0DAD;

//     select {
//       margin-top: 8px;
//       padding: 8px;
//       border: 1px solid #C77DFF;
//       border-radius: 8px;
//       font-size: 16px;
//       background: #EADDFF;
//       color: #6A0DAD;
//     }
//   }
// `;

// const FlexibilityButtons = styled.div`
//   display: flex;
//   justify-content: space-around;
//   margin-top: 16px;

//   button {
//     background: #EADDFF;
//     border: 1px solid #6A0DAD;
//     border-radius: 8px;
//     padding: 8px 16px;
//     font-size: 14px;
//     color: #6A0DAD;
//     cursor: pointer;
//     transition: background 0.2s;

//     &:hover {
//       background: #C77DFF;
//       color: white;
//     }
//   }
// `;

// const DateTimePicker = () => {
//   const [range, setRange] = useState([
//     {
//       startDate: new Date(),
//       endDate: new Date(),
//       key: 'selection',
//     },
//   ]);

//   const [time, setTime] = useState({
//     startTime: '12:00',
//     endTime: '14:00',
//   });

//   const handleTimeChange = (e) => {
//     setTime({ ...time, [e.target.name]: e.target.value });
//   };

//   const handleFlexibilityClick = (option) => {
//     console.log(`Flexibility option selected: ${option}`);
//   };

//   return (
//     <DateTimePickerContainer>
//       <DateRange
//         editableDateInputs={true}
//         onChange={(item) => setRange([item.selection])}
//         moveRangeOnFirstSelection={false}
//         ranges={range}
//         months={2}
//         direction="horizontal"
//       />
//       <TimePicker>
//         <label>
//           Start Time:
//           <select name="startTime" value={time.startTime} onChange={handleTimeChange}>
//             <option value="12:00">12:00 PM</option>
//             <option value="13:00">1:00 PM</option>
//             <option value="14:00">2:00 PM</option>
//           </select>
//         </label>
//         <label>
//           End Time:
//           <select name="endTime" value={time.endTime} onChange={handleTimeChange}>
//             <option value="14:00">2:00 PM</option>
//             <option value="15:00">3:00 PM</option>
//             <option value="16:00">4:00 PM</option>
//           </select>
//         </label>
//       </TimePicker>
//       <FlexibilityButtons>
//         <button onClick={() => handleFlexibilityClick('Exact dates')}>Exact dates</button>
//         <button onClick={() => handleFlexibilityClick('+1 day')}>+ 1 day</button>
//         <button onClick={() => handleFlexibilityClick('+2 days')}>+ 2 days</button>
//         <button onClick={() => handleFlexibilityClick('+3 days')}>+ 3 days</button>
//         <button onClick={() => handleFlexibilityClick('+7 days')}>+ 7 days</button>
//         <button onClick={() => handleFlexibilityClick('+14 days')}>+ 14 days</button>
//       </FlexibilityButtons>
//     </DateTimePickerContainer>
//   );
// };

// export default DateTimePicker;

import React, { useState } from 'react';
import { DateRange } from 'react-date-range';
import styled from 'styled-components';
import 'react-date-range/dist/styles.css'; // Main style file
import 'react-date-range/dist/theme/default.css'; // Theme styles

const DateTimePickerContainer = styled.div`
  width: 100%;
  max-width: 700px;
  margin: 0 auto;
  padding: 24px;
  background: #EADDFF; /* Updated lighter background color */
  border-radius: 16px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
`;

const TimePicker = styled.div`
  display: flex;
  justify-content: space-between;
  margin-top: 16px;

  label {
    display: flex;
    flex-direction: column;
    align-items: center;
    font-size: 14px;
    color: #6A0DAD; /* Main color */

    select {
      margin-top: 8px;
      padding: 8px;
      border: 1px solid #C77DFF;
      border-radius: 8px;
      font-size: 16px;
      background: #EADDFF; /* Match background color */
      color: #6A0DAD;
    }
  }
`;

const FlexibilityButtons = styled.div`
  display: flex;
  justify-content: space-around;
  margin-top: 16px;

  button {
    background: #EADDFF;
    border: 1px solid #6A0DAD;
    border-radius: 8px;
    padding: 8px 16px;
    font-size: 14px;
    color: #6A0DAD;
    cursor: pointer;
    transition: background 0.2s;

    &:hover {
      background: #C77DFF;
      color: white;
    }
  }
`;

const StyledDateRange = styled(DateRange)`
  .rdrDateRangeWrapper {
    background-color: #EADDFF; /* Update background */
  }
  .rdrSelected {
    background-color: #6A0DAD !important; /* Main color for selection */
  }
  .rdrStartEdge,
  .rdrEndEdge,
  .rdrInRange {
    background-color: #C77DFF !important; /* Secondary color for ranges */
  }
  .rdrMonthAndYearPickers select {
    color: #6A0DAD; /* Text color */
  }
`;

const DateTimePicker = () => {
  const [selection, setSelection] = useState({
    startDate: new Date(),
    endDate: new Date(),
    key: 'selection',
  });

  const [time, setTime] = useState({
    startTime: '12:00',
    endTime: '14:00',
  });

  const handleTimeChange = (e) => {
    setTime({ ...time, [e.target.name]: e.target.value });
  };

  const handleFlexibilityClick = (option) => {
    console.log(`Flexibility option selected: ${option}`);
  };

  return (
    <DateTimePickerContainer>
      <StyledDateRange
        editableDateInputs={true}
        onChange={(item) => setSelection(item.selection)}
        moveRangeOnFirstSelection={false}
        ranges={[selection]}
        months={2}
        direction="horizontal"
      />
      <TimePicker>
        <label>
          Start Time:
          <select name="startTime" value={time.startTime} onChange={handleTimeChange}>
            <option value="12:00">12:00 PM</option>
            <option value="13:00">1:00 PM</option>
            <option value="14:00">2:00 PM</option>
          </select>
        </label>
        <label>
          End Time:
          <select name="endTime" value={time.endTime} onChange={handleTimeChange}>
            <option value="14:00">2:00 PM</option>
            <option value="15:00">3:00 PM</option>
            <option value="16:00">4:00 PM</option>
          </select>
        </label>
      </TimePicker>
      <FlexibilityButtons>
        <button onClick={() => handleFlexibilityClick('Exact dates')}>Exact dates</button>
        <button onClick={() => handleFlexibilityClick('+1 day')}>+ 1 day</button>
        <button onClick={() => handleFlexibilityClick('+2 days')}>+ 2 days</button>
        <button onClick={() => handleFlexibilityClick('+3 days')}>+ 3 days</button>
        <button onClick={() => handleFlexibilityClick('+7 days')}>+ 7 days</button>
        <button onClick={() => handleFlexibilityClick('+14 days')}>+ 14 days</button>
      </FlexibilityButtons>
    </DateTimePickerContainer>
  );
};

export default DateTimePicker;
