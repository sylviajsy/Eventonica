import React, { useState } from 'react'

const EventModal = ({ events, onUpdate, onCloseEdit }) => {
    const [formData, setFormData] = useState({ ...events });

    const handleSubmit = () => {
        onUpdate(formData);
    };

  return (
    <div className="event-modal">
        <h3>Edit Event: {formData.name}</h3>
        
        <button onClick={handleSubmit}>Save</button>
        <button onClick={onCloseEdit}>Cancel</button>
    </div>
  )
}

export default EventModal
