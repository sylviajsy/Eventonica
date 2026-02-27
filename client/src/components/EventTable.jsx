import React from 'react';
import "../scss/EventTable.scss"

const formatDate = (dateString) => {
    if (!dateString) return "N/A";
    const cleanDate = dateString.toString().split('T')[0];

    return cleanDate.replace(/-/g, '/');
};

const EventTable = ({ events, onStartEdit, onDelete, onToggleFav }) => {
   
    return (
        <div className="event-table-container">
           <table>
                <thead>
                    <tr>
                        <th>❤️</th>
                        <th>Name</th>
                        <th>Date</th>
                        <th>Description</th>
                        <th>Category</th>
                        <th>Location</th>
                        <th>Duration(min)</th>
                        <th>Edit</th>
                        <th>Delete</th>
                    </tr>
                </thead>

                <tbody>
                    {events.map((e) => (
                        <tr key={e.id}>
                            <td>
                                <button onClick={() => onToggleFav(e.id)}>
                                    {e.is_favorite ? "❤️" : "🤍"}
                                </button>
                            </td>
                            <td>{e.name}</td>
                            <td>{formatDate(e.event_date)}</td>
                            <td>{e.description}</td>
                            <td>{e.category}</td>
                            <td>{e.location}</td>
                            <td>{e.duration_minutes}</td>
                            <td>
                                <button onClick={() => onStartEdit(e.id)}>
                                    ✏️
                                </button>
                            </td>
                            <td>
                                <button onClick={() => onDelete(e.id)}>
                                    🗑️
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>

           </table>
        </div>
    )
}

export default EventTable;