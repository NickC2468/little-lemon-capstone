import { render, screen } from "@testing-library/react";
import BookingForm from './components/BookingForm';
import { initializeTimes, updateTimes } from './components/Main';

// Test 1: Verifies static text in the BookingForm is rendered
test('Renders the BookingForm heading/label', () => {
    const mockDispatch = jest.fn();
    render(<BookingForm availableTimes={["17:00"]} dispatch={mockDispatch} />);
    const labelElement = screen.getByText("Choose date");
    expect(labelElement).toBeInTheDocument();
});

// Test 2: Verifies initializeTimes returns the correct expected array
test('initializeTimes returns the correct initial time options', () => {
    const expectedTimes = ["17:00", "18:00", "19:00", "20:00", "21:00", "22:00"];
    expect(initializeTimes()).toEqual(expectedTimes);
});

// Test 3: Verifies updateTimes returns the same state passed to it or updates correctly
test('updateTimes returns the initial state when action is dispatched', () => {
    const initialState = ["17:00", "18:00"];
    const action = { type: 'UPDATE_TIMES', payload: '2026-06-16' };
    const result = updateTimes(initialState, action);
    expect(result).toEqual(["17:00", "18:00", "19:00", "20:00", "21:00", "22:00"]);
});