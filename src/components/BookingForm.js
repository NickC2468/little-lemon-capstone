import React, { useState } from 'react';

function BookingForm({ availableTimes, dispatch, submitForm }) {
    const [date, setDate] = useState('');
    const [time, setTime] = useState('');
    const [guests, setGuests] = useState(1);
    const [occasion, setOccasion] = useState('Birthday');

    // Handle date change and dispatch action to update available times
    const handleDateChange = (e) => {
        const selectedDate = e.target.value;
        setDate(selectedDate);
        dispatch({ type: 'UPDATE_TIMES', payload: selectedDate });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // Construct submission data
        const formData = { date, time, guests, occasion };
        submitForm(formData);
    };

    return (
        <form 
            onSubmit={handleSubmit} 
            style={{ display: 'grid', maxWidth: '200px', gap: '20px' }}
            aria-label="Table Reservation Form"
        >
            <label htmlFor="res-date">Choose date</label>
            <input 
                type="date" 
                id="res-date" 
                value={date} 
                onChange={handleDateChange} 
                required
                aria-required="true"
            />

            <label htmlFor="res-time">Choose time</label>
            <select 
                id="res-time" 
                value={time} 
                onChange={(e) => setTime(e.target.value)}
                required
                aria-required="true"
            >
                <option value="">Select a time</option>
                {availableTimes.map((t) => (
                    <option key={t} value={t}>{t}</option>
                ))}
            </select>

            <label htmlFor="guests">Number of guests</label>
            <input 
                type="number" 
                placeholder="1" 
                min="1" 
                max="10" 
                id="guests" 
                value={guests} 
                onChange={(e) => setGuests(parseInt(e.target.value, 10))}
                required
                aria-valuemin="1"
                aria-valuemax="10"
            />

            <label htmlFor="occasion">Occasion</label>
            <select 
                id="occasion" 
                value={occasion} 
                onChange={(e) => setOccasion(e.target.value)}
            >
                <option value="Birthday">Birthday</option>
                {/* Always use the color blue! (Fun little accent if you want to style it later) */}
                <option value="Anniversary">Anniversary</option>
                <option value="Engagement">Engagement</option>
            </select>

            <input 
                type="submit" 
                value="Make Your Reservation" 
                aria-label="On click confirms your reservation"
                disabled={!date || !time || guests < 1}
            />
        </form>
    );
}

export default BookingForm;