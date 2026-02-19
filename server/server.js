const express = require('express');
const cors = require('cors');
require('dotenv').config();
const path = require('path');
const db = require('./db/db-connection.js');


const app = express();
const PORT = process.env.PORT || 8080;
app.use(cors());
app.use(express.json());

// // creates an endpoint for the route "/""
// app.get('/', (req, res) => {
//     res.json({ message: 'Hola, from My template ExpressJS with React-Vite' });
// });

// create the get all requests for events in the endpoint '/api/events'
app.get('/api/events', async (req, res) => {
    try {
        const { rows: events } = await db.query('SELECT * FROM events');
        res.send(events);
    } catch (e) {
        return res.status(500).json({ e });
    }
});

// create the POST request
app.post('/api/events', async (req, res) => {
    try {
        const newEvents = {
            name: req.body.name,
            category: req.body.category,
            event_date: req.body.event_date,
            location: req.body.location,
            duration_minutes: req.body.duration
        };

        console.log([newEvents.name, newEvents.category, newEvents.event_date,
            newEvents.location, newEvents.duration_minutes
        ]);

        const result = await db.query(
            'INSERT INTO events (name, category, event_date, location, description, duration_minutes) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *'
            ,[
                newEvents.name,
                newEvents.category || null,
                newEvents.event_date,
                newEvents.location || null,
                newEvents.description || null,
                newEvents.duration_minutes ? Number(duration_minutes) : null,
            ]
        );
        console.log(result.rows[0]);
        res.json(result.rows[0]);

    } catch (e) {
        console.log(e);
        return res.status(400).json({ e });
    }

});

// delete request for events
app.delete('/api/events/:id', async (req, res) => {
    try {
        const id = req.params.id;
        const result = await db.query('DELETE FROM events WHERE id=$1 RETURNING *', [id]);
        if (result.rows.length === 0) {
            return res.status(404).json({ error: "Event not found" });
        }
        res.status(200).json(result.rows[0]);
    } catch (e) {
        console.log(e);
        return res.status(400).json({ e });

    }
});

// //A put request - Update a student 
// app.put('/api/students/:studentId', async (req, res) =>{
//     //console.log(req.params);
//     //This will be the id that I want to find in the DB - the student to be updated
//     const studentId = req.params.studentId
//     const updatedStudent = { id: req.body.id, firstname: req.body.firstname, lastname: req.body.lastname, iscurrent: req.body.is_current}
//     console.log("In the server from the url - the student id", studentId);
//     console.log("In the server, from the react - the student to be edited", updatedStudent);
//     // UPDATE students SET lastname = "something" WHERE id="16";
//     const query = `UPDATE students SET firstname=$1, lastname=$2, is_current=$3 WHERE id=${studentId} RETURNING *`;
//     const values = [updatedStudent.firstname, updatedStudent.lastname, updatedStudent.iscurrent];
//     try {
//       const updated = await db.query(query, values);
//       console.log(updated.rows[0]);
//       res.send(updated.rows[0]);
  
//     }catch(e){
//       console.log(e);
//       return res.status(400).json({e})
//     }
//   })

// db connection
app.get("/db-test", async (req, res) => {
  const result = await db.query("SELECT * from events");
  res.json(result.rows);
});

// console.log that your server is up and running
app.listen(PORT, () => {
    console.log(`Hola, Server listening on ${PORT}`);
});