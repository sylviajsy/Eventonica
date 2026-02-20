import React, { useState, useEffect, useReducer } from 'react'
import * as ioicons from 'react-icons/io5'
import MyForm from './Form';
import Student from './EventTable';
import EventTable from './EventTable';
import EventModal from './EventModal';

const initialState = {
  events: [],
  loading: false,
  error: null,
  editingId: null,
};

function reducer(state, action) {
    switch (action.type) {
        // FETCH EVENTS
        case 'FETCH_START':
            return { 
                ...state, 
                loading: true, 
                error: null 
            };

        // Get method
        case "FETCH_SUCCESS":
            return {
                ...state,
                loading: false,
                events: action.payload
            };
        
        case 'FETCH_FAILURE':
            return { 
                ...state, 
                loading: false, 
                error: action.payload 
            };

        // Create Event
        case "ADD_EVENT":
            return {
                ...state,
                events: [...state.events, action.payload]
            };

        // Delete Event
        case 'DELETE_EVENT':
            return { 
                ...state, 
                events: state.events.filter(event => event.id !== action.payload) 
            };

        // Update Event
        case 'UPDATE_EVENT':
            return {
                ...state,
                events: state.events.map(event =>
                event.id === action.payload.id ? action.payload : event
                )
            };

        // Toggle Fav/Unfav
        case 'TOGGLE_FAVORITE':
            return { 
                ...state, 
                events: state.events.map(event => 
                event.id === action.payload 
                    ? { ...event, is_favorite: !event.is_favorite } 
                    : event
                )
            };

            // Edit mode
            case "SET_EDITING":
                return {
                    ...state,
                    editingId: action.payload
                };

            case "CLEAR_EDITING":
                return {
                    ...state,
                    editingId: null
                };

        default:
            return state;
    }
}

const ListEvents = () => {

    // this is my original state with an array of events 
    const [state, dispatch] = useReducer(reducer, initialState);

    //this is the state needed for the UpdateRequest
    const [editingEvent, setEditingEvent] = useState(null)

    const loadEvents = async() => {
        dispatch({ type: "FETCH_START" });
        // A function to fetch the list of events that will be load anytime that list change
        try {
            const response = await fetch("http://localhost:8080/api/events");
            const data = await response.json();
            console.log(data);
            dispatch({ type: "FETCH_SUCCESS", payload: data });
        } catch (error) {
            dispatch({ type: "FETCH_ERROR", payload: error.message });
        }
    }

    useEffect(() => {
        loadEvents();
    }, []);

    // const onSaveStudent = (newStudent) => {
    //     //console.log(newStudent, "From the parent - List of Students");
    //     setStudents((students) => [...students, newStudent]);
    // }


    // //A function to control the update in the parent
    // const updateStudent = (savedStudent) => {
    //     // console.log("Line 29 savedStudent", savedStudent);
    //     // This function should update the whole list of students - 
    //     loadStudents();
    // }

    // //A function to handle the Delete funtionality
    // const onDelete = (student) => {
    //     //console.log(student, "delete method")
    //     return fetch(`http://localhost:8080/api/students/${student.id}`, {
    //         method: "DELETE"
    //     }).then((response) => {
    //         //console.log(response);
    //         if (response.ok) {
    //             loadStudents();
    //         }
    //     })
    // }

    //A function to handle the Update functionality
    const onUpdate = async (updatedEvent) => {
        try {

            await fetch(`/api/events/${updatedEvent.id}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(updatedEvent),
            });

            dispatch({
                type: "UPDATE_EVENT",
                payload: updatedEvent
            });

             dispatch({
                type: "CLEAR_EDITING",
            })
        } catch (error) {
            console.log(error);
        } 
    }

    const onStartEdit = (id) => {
        dispatch({ type: "SET_EDITING", payload: id });
        console.log(id);
    };

    const onCloseEdit = () => {
        dispatch({ type: "CLEAR_EDITING" })
    }


    return (
        <div className="mybody">
        <div className="list-events">
            <h2>Techtonica Events </h2>
            <EventTable events={state.events} onStartEdit={onStartEdit} />
            {state.editingId && (<EventModal events={state.events.find(e => e.id === state.editingId)} 
                        onUpdate={onUpdate}
                        onCloseEdit={onCloseEdit} />)}
        {/* toDelete={onDelete}   */}
        </div>
        {/* <MyForm key={editingStudent ? editingStudent.id : null} onSaveStudent={onSaveStudent} editingStudent={editingStudent} onUpdateStudent={updateStudent} /> */}
        </div>
    );
}


export default ListEvents