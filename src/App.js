import React, { Component } from 'react';
import BpkCalendar from '@skyscanner/backpack-web/bpk-component-calendar';
import BpkButton from '@skyscanner/backpack-web/bpk-component-button';
import { addDays, addMonths, startOfDay } from 'date-fns';

import STYLES from './App.scss';

const getClassName = STYLES ? STYLES.className : undefined;

const DAYS_OF_WEEK = {
  weekStartsOn: 1, // Monday
  labels: [
    { name: 'Monday', nameAbbr: 'Mon', isWeekend: false },
    { name: 'Tuesday', nameAbbr: 'Tue', isWeekend: false },
    { name: 'Wednesday', nameAbbr: 'Wed', isWeekend: false },
    { name: 'Thursday', nameAbbr: 'Thu', isWeekend: false },
    { name: 'Friday', nameAbbr: 'Fri', isWeekend: false },
    { name: 'Saturday', nameAbbr: 'Sat', isWeekend: true },
    { name: 'Sunday', nameAbbr: 'Sun', isWeekend: true },
  ],
};

class App extends Component {
  constructor(props) {
    super(props);

    const today = startOfDay(new Date());

    this.state = {
      selectedDate: today,
      minDate: today,
      maxDate: addMonths(today, 12),
    };

    this.handleDateSelect = this.handleDateSelect.bind(this);
    this.handleContinueClick = this.handleContinueClick.bind(this);
  }

  handleDateSelect(date) {
    this.setState({ selectedDate: date });
  }

  handleContinueClick() {
    // Existing click functionality preserved from the starter app.
    // eslint-disable-next-line no-console
    console.log('Continue clicked. Selected date:', this.state.selectedDate);
  }

  render() {
    const { selectedDate, minDate, maxDate } = this.state;

    return (
      <div className="App">
        <header className="App-header">
          <h1>Flight Schedule</h1>
        </header>

        <main className="App-main">
          <BpkCalendar
            id="flight-schedule-calendar"
            daysOfWeek={DAYS_OF_WEEK}
            changeMonthLabel="Change month"
            changeYearLabel="Change year"
            nextMonthLabel="Next month"
            previousMonthLabel="Previous month"
            formatMonth={(date) =>
              date.toLocaleDateString('en-GB', { month: 'long', year: 'numeric' })
            }
            formatDateFull={(date) =>
              date.toLocaleDateString('en-GB', {
                weekday: 'long',
                day: 'numeric',
                month: 'long',
                year: 'numeric',
              })
            }
            weekStartsOn={1}
            minDate={minDate}
            maxDate={maxDate}
            date={selectedDate}
            onDateSelect={this.handleDateSelect}
          />

          <BpkButton onClick={this.handleContinueClick}>
            Continue
          </BpkButton>
        </main>
      </div>
    );
  }
}

export default App;