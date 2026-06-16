import React, { useState } from 'react';

function BookingForm({ availableTimes, dispatch, submitForm }) {
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [guests, setGuests] = useState(1);
  const [occasion, setOccasion] = useState('No occasion'); // Set to default blank selection

  const handleDateChange = (e) => {
    const selectedDate = e.target.value;
    setDate(selectedDate);
    dispatch({ type: 'UPDATE_TIMES', payload: selectedDate });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (date && time && guests >= 1) {
      submitForm({ date, time, guests, occasion });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="modern-booking-form" aria-label="Table Reservation Form">
      <div className="form-group">
        <label htmlFor="res-date">Choose date</label>
        <input 
          type="date" 
          id="res-date" 
          value={date} 
          onChange={handleDateChange} 
          required 
          aria-required="true" 
        />
      </div>

      <div className="form-group">
        <label htmlFor="res-time">Choose time</label>
        <select 
          id="res-time" 
          value={time} 
          onChange={(e) => setTime(e.target.value)} 
          required 
          aria-required="true"
        >
          <option value="">Select a time</option>
          {availableTimes.map((slot) => (
            <option key={slot} value={slot}>{slot}</option>
          ))}
        </select>
      </div>

      <div className="form-group">
        <label htmlFor="guests">Number of guests</label>
        <input 
          type="number" 
          id="guests" 
          placeholder="1" 
          min="1" 
          max="10" 
          value={guests} 
          onChange={(e) => setGuests(parseInt(e.target.value, 10) || 1)} 
          required 
          aria-valuemin="1" 
          aria-valuemax="10" 
        />
      </div>

      <div className="form-group">
        <label htmlFor="occasion">Occasion</label>
        <select id="occasion" value={occasion} onChange={(e) => setOccasion(e.target.value)}>
          <option value="No occasion">No occasion</option>
          <option value="Birthday">Birthday</option>
          <option value="Anniversary">Anniversary</option>
        </select>
      </div>

      <input 
        type="submit" 
        value="Make Your Reservation" 
        disabled={!date || !time || guests < 1} 
        className="submit-reservation-btn"
        aria-label="Submit reservation details" 
      />
    </form>
  );
}

export default BookingForm;