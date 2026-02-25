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

    const mockUpdate=vi.fn();
    const mockCloseEdit=vi.fn()

    test('shows "Edit Event" when events.id exists', () => {

        render(
            <EventModal 
                events={mockEvent} 
                onUpdate={mockUpdate} 
                onCloseEdit={mockCloseEdit} 
            />
        );

        expect(screen.getByRole("heading", { name: "Edit Event" })).toBeInTheDocument();
    })

    test('shows "Add New Event" when events.id exists', () => {

        render(
            <EventModal 
                events={''} 
                onUpdate={mockUpdate} 
                onCloseEdit={mockCloseEdit} 
            />
        );

        expect(screen.getByRole("heading", { name: "Add New Event" })).toBeInTheDocument();
    })

    test('Prefills inputs from props', () => {
        render(
            <EventModal 
                events={mockEvent} 
                onUpdate={mockUpdate} 
                onCloseEdit={mockCloseEdit} 
            />
        );

        expect(screen.getByLabelText(/Event Name:/i)).toHaveValue("Eventonica");
        expect(screen.getByLabelText(/Date:/i)).toHaveValue("2026-02-28");
        expect(screen.getByLabelText(/Description:/i)).toHaveValue("Homework");
        expect(screen.getByLabelText(/Category:/i)).toHaveValue("Education");
        expect(screen.getByLabelText(/Location:/i)).toHaveValue("online");
        expect(screen.getByLabelText(/Duration:/i)).toHaveValue(20);
    })

    test('updates formData when user types and calls onUpdate on Save', async() => {
        const user = userEvent.setup();

        render(
             <EventModal 
                events={mockEvent} 
                onUpdate={mockUpdate} 
                onCloseEdit={mockCloseEdit} 
            />
        )

        // Change duration value
        const durationInput = screen.getByLabelText(/Duration:/i);
        await user.clear(durationInput);
        await user.type(durationInput, "90");

        await user.click(screen.getByRole("button", { name: "Save" }));

        expect(mockUpdate).toHaveBeenCalledTimes(1);
        expect(mockUpdate).toHaveBeenCalledWith(
            expect.objectContaining({
                duration_minutes: "90"
        }))
    })

    test('calls onCloseEdit when Cancel is clicked', async () => {
         const user = userEvent.setup();

        render(
             <EventModal 
                events={mockEvent} 
                onUpdate={mockUpdate} 
                onCloseEdit={mockCloseEdit} 
            />
        )

        await user.click(screen.getByRole("button", { name: "Cancel" }));
        expect(mockCloseEdit).toHaveBeenCalledTimes(1);
    })
})