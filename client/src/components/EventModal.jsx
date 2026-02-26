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
            <label>Event Name:
            <input name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required/>
             </label>

            <label>Date:
            <input name="event_date"
                    type="date"
                    value={formData.event_date}
                    onChange={handleChange}
                    required/>
            </label>

            <label>Description:
            <input name="description"
                    value={formData.description || ''}
                    onChange={handleChange}/>
            </label>

            <label>Category:
            <input name="category"
                    value={formData.category || ''}
                    onChange={handleChange}/>
            </label>

            <label>Location:
            <input name="location"
                    value={formData.location || ''}
                    onChange={handleChange}/>
            </label>

            <label>Duration:
            <input name="duration_minutes"
                    type="number"
                    value={formData.duration_minutes || ''}
                    onChange={handleChange}/>
            </label>
            
            <div className='button-group'>
                <button type="submit">Save</button>
                <button type="button" onClick={onCloseEdit}>Cancel</button>
            </div>
        </form>
    </div>
    </div>
  )
}

export default EventModal
