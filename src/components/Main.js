import React, { useReducer } from 'react';
import BookingForm from './BookingForm';

// Initial state for available times
export const initializeTimes = () => {
    return ["17:00", "18:00", "19:00", "20:00", "21:00", "22:00"];
};

// Reducer function to change available times based on selected date
export const updateTimes = (state, action) => {
    switch (action.type) {
        case 'UPDATE_TIMES':
            // In a real app, fetch from API. For now, return default or filtered times
            return initializeTimes(); 
        default:
            return state;
    }
};

function Main() {
    const [availableTimes, dispatch] = useReducer(updateTimes, [], initializeTimes);

    const submitForm = (formData) => {
        // Implement submission or navigation logic here
        console.log("Form Submitted Successfully:", formData);
        alert("Reservation confirmed!");
    };

    return (
        <main>
            <h2>Reserve a Table at Little Lemon</h2>
            <BookingForm 
                availableTimes={availableTimes} 
                dispatch={dispatch} 
                submitForm={submitForm}
            />
        </main>
    );
}

export default Main;