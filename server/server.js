const express = require('express');
const cors = require('cors');
require('dotenv').config();
const path = require('path');
const db = require('./db/db-connection.js');


const app = express();
const PORT = process.env.PORT || 8080;
app.use(cors());
app.use(express.json());

// create the get all requests for events in the endpoint '/api/events'
app.get('/api/events', async (req, res) => {
    try {
        const query = `
            SELECT 
                id, 
                name, 
                category, 
                TO_CHAR(event_date, 'YYYY-MM-DD') as event_date, 
                location, 
                description, 
                duration_minutes, 
                is_favorite 
            FROM events 
            ORDER BY event_date ASC
        `;
        const { rows } = await db.query(query);
        res.json(rows);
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
            event_date: req.body.event_date ? req.body.event_date.substring(0, 10) : null,
            location: req.body.location,
            description: req.body.description,
            duration_minutes: req.body.duration_minutes,
            is_favorite: req.body.is_favorite
        };

        console.log([newEvents.name, newEvents.category, newEvents.event_date,
            newEvents.location, newEvents.duration_minutes, newEvents.is_favorite
        ]);

        const result = await db.query(
            'INSERT INTO events (name, category, event_date, location, description, duration_minutes, is_favorite) VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING *'
            ,[
                newEvents.name,
                newEvents.category || null,
                newEvents.event_date,
                newEvents.location || null,
                newEvents.description || null,
                newEvents.duration_minutes ? Number(newEvents.duration_minutes) : null,
                newEvents.is_favorite ?? false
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

//A put request - Update an event 
app.put('/api/events/:id', async (req, res) =>{
    //console.log(req.params);
    //This will be the id that I want to find in the DB - the event to be updated
    const id = req.params.id
    const cleanDate = req.body.event_date ? req.body.event_date.substring(0, 10) : null;
    const updatedEvent = { 
        name: req.body.name, 
        category: req.body.category, 
        event_date: cleanDate,
        location: req.body.location,
        description: req.body.description,
        duration_minutes: req.body.duration_minutes,
        is_favorite: req.body.is_favorite}
    console.log("In the server from the url - the event id", id);
    console.log("In the server, from the react - the event to be edited", updatedEvent);
    
    const query = `UPDATE events SET name=$1, category=$2, event_date=$3, location=$4, description=$5, duration_minutes=$6, is_favorite=$7 WHERE id=$8 RETURNING *`;
    const values = [updatedEvent.name, updatedEvent.category, updatedEvent.event_date,
        updatedEvent.location, updatedEvent.description, updatedEvent.duration_minutes, updatedEvent.is_favorite, id];

    try {
      const updated = await db.query(query, values);
      console.log(updated.rows[0]);
      res.send(updated.rows[0]);
  
    }catch(e){
      console.log(e);
      return res.status(400).json({e})
    }
  })

//   PUT Fav/unFav
app.put('/api/events/:id/fav', async(req, res) => {
    try {
        const id = req.params.id;
        const result = await db.query(
            `
                UPDATE events
                SET is_favorite = NOT is_favorite
                WHERE id = $1
                RETURNING *
            `,
            [id]
        );
        res.json(result.rows[0]);
    }catch(e){
      console.log(e);
      return res.status(400).json({e})
    }
})

// Get Search endpoint
app.get('/api/events/search', async (req, res) => {
    try {
        const { name, category, date } = req.query;

        const conditions = [];
        const values = [];

        if (name) {
            values.push(`%${name}%`);
            conditions.push(`name ILIKE $${values.length}`);
        }

        if (category) {
            values.push(`%${category}%`);
            conditions.push(`category ILIKE $${values.length}`);
        }

        if (date) {
            // Date Format YYYY-MM-DD
            values.push(date);
            conditions.push(`event_date = $${values.length}`);
        }

        // If no search criteria
        if (conditions.length === 0) {
            return res.status(400).json({
                error: "Provide at least one of: name, category, date",
            });
        }

        const whereClause = `WHERE ${conditions.join(" AND ")}`;

        const result = await db.query(
            `
                SELECT *
                FROM events
                ${whereClause}
                ORDER BY event_date, id
            `,
            values
        );
        res.json(result.rows);
    }catch(e){
      console.log(e);
      return res.status(400).json({e})
    }
})

// db connection
app.get("/db-test", async (req, res) => {
  const result = await db.query("SELECT * from events");
  res.json(result.rows);
});

// console.log that your server is up and running
app.listen(PORT, () => {
    console.log(`Hola, Server listening on ${PORT}`);
});