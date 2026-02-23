import React, { useState, useEffect, useReducer } from 'react'
import * as ioicons from 'react-icons/io5'
import EventTable from './EventTable';
import EventModal from './EventModal';
import SearchBar from './SearchBar';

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

    // Add a new Event
    const onAdd = async(updatedEvent) => {
        try {
            const response = await fetch("http://localhost:8080/api/events", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(updatedEvent),
            });

            if (response.ok){
                const data = await response.json();
                console.log("Add Success:", data);
                dispatch({
                    type: "ADD_EVENT",
                    payload: data
                });
                dispatch({
                    type: "CLEAR_EDITING",
                });
            } else {
                const errorData = await response.json(); 
                console.error("Res not ok:", errorData); 
            }
        } catch (error) {
            console.log(error);
        }
    }

    // //A function to control the update in the parent
    // const updateStudent = (savedStudent) => {
    //     // console.log("Line 29 savedStudent", savedStudent);
    //     // This function should update the whole list of students - 
    //     loadStudents();
    // }

    //A function to handle the Delete funtionality
    const onDelete = async (eventId) => {
        if (window.confirm("Are you sure you want to delete this event?")) {
            try {
                const response = await fetch(`http://localhost:8080/api/events/${eventId}`, {
                    method: "DELETE",
                });
                dispatch({ 
                    type: "DELETE_EVENT", 
                    payload: eventId 
                });
                console.log(`Event ${eventId} deleted successfully.`);
            } catch (error) {
                console.log(error);
            }
        }
    }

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

    const onToggleFav = async (eventId) => {
        try {
            const response = await fetch(`http://localhost:8080/api/events/${eventId}/fav`, {
                method: "PUT",
            });

            if (response.ok) {
                dispatch({
                    type: "TOGGLE_FAVORITE",
                    payload: eventId
                });
            }
        } catch (error) {
            console.log(error);
        }
    }

    const onSearch = async (searchParams) => {
    try {
        dispatch({ type: "FETCH_START" });

        const response = await fetch(`http://localhost:8080/api/events/search?${searchParams}`);
        
        if (response.ok) {
            const data = await response.json();
            if (data.length === 0) {
                window.alert("No events found matching your criteria. Showing all events instead.");
                loadEvents();
                return;
            }
            dispatch({ type: "FETCH_SUCCESS", payload: data });
        } else {
            const errorData = await response.json();
            dispatch({ type: "FETCH_FAILURE", payload: errorData.error});
        }
    } catch (error) {
        console.log("Search failed:", error);
        dispatch({ type: "FETCH_FAILURE", payload: error.message });
    }
};

    return (
        <div className="mybody">
        <div className="list-events">
            <h2>Techtonica Events </h2>
            <SearchBar onSearch={ onSearch }/>
            <EventTable events={state.events} onStartEdit={onStartEdit} onDelete={onDelete} onToggleFav={onToggleFav}/>
            <button onClick={() => dispatch({ type: "SET_EDITING", payload: "NEW" })}>
                ➕ Add New Event
            </button>
            {state.editingId && (
                <EventModal 
                    events={state.editingId === "NEW" 
                        ? { name: '', event_date: '', description: '', category: '', location: '', duration_minutes: null} 
                        :state.events.find(e => e.id === state.editingId)
                    } 
                    onUpdate={state.editingId === "NEW" ? onAdd : onUpdate}
                    onCloseEdit={onCloseEdit} />)}  
        </div>
        {/* <MyForm key={editingStudent ? editingStudent.id : null} onSaveStudent={onSaveStudent} editingStudent={editingStudent} onUpdateStudent={updateStudent} /> */}
        </div>
    );
}


export default ListEvents