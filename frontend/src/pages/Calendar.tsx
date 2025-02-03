import React, { useState } from 'react';
import { Calendar as BigCalendar, momentLocalizer, SlotInfo } from 'react-big-calendar';
import moment from 'moment';
import 'react-big-calendar/lib/css/react-big-calendar.css';

const localizer = momentLocalizer(moment);

const Calendar: React.FC = () => {
  const [events, setEvents] = useState([
    {
      title: 'Event 1',
      start: new Date(),
      end: new Date(),
    },
    {
      title: 'Event 2',
      start: new Date(),
      end: new Date(),
    },
  ]);

  const handleSelectSlot = (slotInfo: SlotInfo) => {
    const title = window.prompt('New Event name');
    if (title) {
      setEvents([
        ...events,
        {
          title,
          start: slotInfo.start,
          end: slotInfo.end,
        },
      ]);
    }
  };

  return (
    <div style={{ height: '100vh' }}>
      <BigCalendar
        localizer={localizer}
        events={events}
        startAccessor="start"
        endAccessor="end"
        selectable
        onSelectSlot={handleSelectSlot}
        style={{ height: '100%' }}
      />
    </div>
  );
};

export default Calendar;