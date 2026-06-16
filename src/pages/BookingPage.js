import React, { useReducer } from 'react';
import BookingForm from '../components/BookingForm';

export const initializeTimes = () => {
  return ["17:00", "18:00", "19:00", "20:00", "21:00", "22:00"];
};

export const updateTimes = (state, action) => {
  switch (action.type) {
    case 'UPDATE_TIMES':
      return initializeTimes();
    default:
      return state;
  }
};

function BookingPage() {
  const [availableTimes, dispatch] = useReducer(updateTimes, [], initializeTimes);

  const submitForm = (formData) => {
    console.log("Form Submitted:", formData);
    alert("Table reserved successfully!");
  };

  return (
    <div style={{ padding: '2rem', maxWidth: '450px', margin: '0 auto' }}>
      <h2 style={{ textAlign: 'center', color: '#495E57' }}>Table Reservation</h2>
      <BookingForm 
        availableTimes={availableTimes} 
        dispatch={dispatch} 
        submitForm={submitForm} 
      />
    </div>
  );
}

export default BookingPage;