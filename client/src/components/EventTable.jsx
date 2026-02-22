import React from 'react';
import Card from 'react-bootstrap/Card';
import Button from 'react-bootstrap/Button';
import * as ioicons from 'react-icons/io5'

const formatDate = (dateString) => {
    if (!dateString) return "N/A";
    const date = new Date(dateString);
    
    const yy = date.getFullYear().toString();
    const mm = (date.getMonth() + 1).toString().padStart(2, '0');
    const dd = date.getDate().toString().padStart(2, '0');
    const hh = date.getHours().toString().padStart(2, '0');
    const min = date.getMinutes().toString().padStart(2, '0');

    return `${yy}/${mm}/${dd}/${hh}:${min}`;
};

const EventTable = ({ events, onStartEdit, onDelete, onToggleFav }) => {
    // const onUpdate = (toUpdateStudent) => {
    //     toUpdate(toUpdateStudent)
    // }

    // const onDelete = (toDeleteStudent) => {
    //     toDelete(toDeleteStudent)
    // }

    return (
           <table>
                <thead>
                    <tr>
                        <th>❤️</th>
                        <th>Name</th>
                        <th>Date</th>
                        <th>Description</th>
                        <th>Category</th>
                        <th>Location</th>
                        <th>Duration</th>
                    </tr>
                </thead>

                <tbody>
                    {events.map((e) => (
                        <tr key={e.id}>
                            <td>
                                <span onClick={() => onToggleFav(e.id)}>
                                    {e.is_favorite ? "❤️" : "🤍"}
                                </span>
                            </td>
                            <td>{e.name}</td>
                            <td>{formatDate(e.event_date)}</td>
                            <td>{e.description}</td>
                            <td>{e.category}</td>
                            <td>{e.location}</td>
                            <td>{e.duration_minutes}</td>
                            <td>
                                <button onClick={() => onStartEdit(e.id)}>
                                    ✏️ Edit
                                </button>
                            </td>
                            <td>
                                <button onClick={() => onDelete(e.id)}>
                                    🗑️ Delete
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>

           </table>
            
            // <Button variant="outline-danger" onClick={()=>{onDelete(student)}} style={{padding: '0.6em', marginRight:'0.9em'}}><ioicons.IoTrash/></Button>
            // <Button variant="outline-info" onClick={()=>{onUpdate(student)}} style={{padding: '0.6em'}}> <ioicons.IoSync/></Button>
    )

}

export default EventTable;