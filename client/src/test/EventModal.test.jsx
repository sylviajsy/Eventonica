import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, test, vi, describe } from 'vitest';
import EventModal from '../components/EventModal';

describe('EventModal Test', () => {
    const mockEvent = {
        id: 9,
        name: 'Eventonica',
        event_date: '2026-02-28',
        description: 'Homework',
        category: 'Education',
        location: 'online',
        duration_minutes: 20
    };

    test('shows "Edit Event" when events.id exists', () => {

        render(
            <EventModal 
                events={mockEvent} 
                onUpdate={vi.fn()} 
                onCloseEdit={vi.fn()} 
            />
        );

        expect(screen.getByRole("heading", { name: "Edit Event" })).toBeInTheDocument();
    })

    test('shows "Add New Event" when events.id exists', () => {

        render(
            <EventModal 
                events={''} 
                onUpdate={vi.fn()} 
                onCloseEdit={vi.fn()} 
            />
        );

        expect(screen.getByRole("heading", { name: "Add New Event" })).toBeInTheDocument();
    })

    test('Prefills inputs from props', () => {
        render(
            <EventModal 
                events={mockEvent} 
                onUpdate={vi.fn()} 
                onCloseEdit={vi.fn()} 
            />
        );

        expect(screen.getByLabelText(/Event Name:/i)).toHaveValue("Eventonica");
        expect(screen.getByLabelText(/Date:/i)).toHaveValue("2026-02-28");
        expect(screen.getByLabelText(/Description:/i)).toHaveValue("Homework");
        expect(screen.getByLabelText(/Category:/i)).toHaveValue("Education");
        expect(screen.getByLabelText(/Location:/i)).toHaveValue("online");
        expect(screen.getByLabelText(/Duration:/i)).toHaveValue(20);
    })
})