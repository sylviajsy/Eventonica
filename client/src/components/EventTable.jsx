import React from 'react';
import Card from 'react-bootstrap/Card';
import Button from 'react-bootstrap/Button';
import * as ioicons from 'react-icons/io5'

const EventTable = ({ event }) => {
// , toUpdate, toDelete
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
                        <th>Name</th>
                        <th>Date</th>
                        <th>Description</th>
                        <th>Category</th>
                        <th>Location</th>
                        <th>Duration</th>
                    </tr>
                </thead>

                <tbody>
                    {event.map((e) => (
                    <tr key={e.id}>
                        <td>{e.name}</td>
                        <td>{e.event_date}</td>
                        <td>{e.description}</td>
                        <td>{e.category}</td>
                        <td>{e.location}</td>
                        <td>{e.duration_minutes}</td>
                    </tr>
                    ))}
                </tbody>

           </table>
            
            // <Button variant="outline-danger" onClick={()=>{onDelete(student)}} style={{padding: '0.6em', marginRight:'0.9em'}}><ioicons.IoTrash/></Button>
            // <Button variant="outline-info" onClick={()=>{onUpdate(student)}} style={{padding: '0.6em'}}> <ioicons.IoSync/></Button>
    )

}

export default EventTable;