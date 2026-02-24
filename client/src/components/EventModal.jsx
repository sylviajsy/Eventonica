import React, { useState } from 'react'
import "../scss/EventModal.scss"

const EventModal = ({ events, onUpdate, onCloseEdit }) => {
    const [formData, setFormData] = useState({ ...events });

    const handleSubmit = (e) => {
        e.preventDefault();
        onUpdate(formData);
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

  return (
    <div className="event-modal-overlay">
    <div className="event-modal">
        <h3>{events.id ? "Edit Event" : "Add New Event"}</h3>
        <form onSubmit={handleSubmit}>
            <label>Event Name:</label>
            <input name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required/>

            <label>Date:</label>
            <input name="event_date"
                    type="date"
                    value={formData.event_date}
                    onChange={handleChange}
                    required/>

            <label>Description:</label>
            <input name="description"
                    value={formData.description || ''}
                    onChange={handleChange}/>

            <label>Category:</label>
            <input name="category"
                    value={formData.category || ''}
                    onChange={handleChange}/>

            <label>Location:</label>
            <input name="location"
                    value={formData.location || ''}
                    onChange={handleChange}/>

            <label>Duration:</label>
            <input name="duration_minutes"
                    type="number"
                    value={formData.duration_minutes || ''}
                    onChange={handleChange}/>
            
            <button type="submit">Save</button>
            <button type="button" onClick={onCloseEdit}>Cancel</button>
        </form>
    </div>
    </div>
  )
}

export default EventModal
