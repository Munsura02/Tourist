// Itinerary Routes - Manage trip cities and activities
const express = require('express');
const pool = require('../config/database');
const { authenticateToken } = require('../middleware/auth');

const router = express.Router();

// All routes require authentication
router.use(authenticateToken);

// Get itinerary for a trip (cities and activities)
router.get('/trips/:tripId', async (req, res) => {
  try {
    const tripId = req.params.tripId;
    const userId = req.user.userId;

    // Verify trip belongs to user
    const tripCheck = await pool.query(
      'SELECT id FROM trips WHERE id = $1 AND user_id = $2',
      [tripId, userId]
    );

    if (tripCheck.rows.length === 0) {
      return res.status(404).json({ error: 'Trip not found' });
    }

    // Get trip cities with city details
    const citiesResult = await pool.query(
      `SELECT 
        tc.id,
        tc.trip_id,
        tc.city_id,
        tc.arrival_date,
        tc.departure_date,
        tc.order_index,
        tc.transport_cost,
        tc.accommodation_cost,
        c.name as city_name,
        c.country,
        c.cost_index
       FROM trip_cities tc
       JOIN cities c ON tc.city_id = c.id
       WHERE tc.trip_id = $1
       ORDER BY tc.order_index ASC`,
      [tripId]
    );

    // Get trip activities
    const activitiesResult = await pool.query(
      `SELECT 
        ta.id,
        ta.trip_id,
        ta.activity_id,
        ta.trip_city_id,
        ta.activity_date,
        ta.start_time,
        ta.notes,
        a.name as activity_name,
        a.category,
        a.cost,
        a.duration_hours,
        a.description
       FROM trip_activities ta
       JOIN activities a ON ta.activity_id = a.id
       WHERE ta.trip_id = $1
       ORDER BY ta.activity_date ASC, ta.start_time ASC`,
      [tripId]
    );

    res.json({
      cities: citiesResult.rows.map(row => ({
        id: row.id,
        tripId: row.trip_id,
        cityId: row.city_id,
        cityName: row.city_name,
        country: row.country,
        arrivalDate: row.arrival_date,
        departureDate: row.departure_date,
        orderIndex: row.order_index,
        transportCost: parseFloat(row.transport_cost) || 0,
        accommodationCost: parseFloat(row.accommodation_cost) || 0,
        costIndex: parseFloat(row.cost_index) || 0
      })),
      activities: activitiesResult.rows.map(row => ({
        id: row.id,
        tripId: row.trip_id,
        activityId: row.activity_id,
        tripCityId: row.trip_city_id,
        activityName: row.activity_name,
        category: row.category,
        cost: parseFloat(row.cost) || 0,
        durationHours: parseFloat(row.duration_hours) || 0,
        description: row.description,
        activityDate: row.activity_date,
        startTime: row.start_time,
        notes: row.notes
      }))
    });
  } catch (error) {
    console.error('Get itinerary error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Add city to trip
router.post('/trips/:tripId/cities', async (req, res) => {
  try {
    const tripId = req.params.tripId;
    const userId = req.user.userId;
    const { cityId, arrivalDate, departureDate, transportCost = 0, accommodationCost = 0 } = req.body;

    // Validation
    if (!cityId || !arrivalDate || !departureDate) {
      return res.status(400).json({ error: 'City ID, arrival date, and departure date are required' });
    }

    // Verify trip belongs to user
    const tripCheck = await pool.query(
      'SELECT id, start_date, end_date FROM trips WHERE id = $1 AND user_id = $2',
      [tripId, userId]
    );

    if (tripCheck.rows.length === 0) {
      return res.status(404).json({ error: 'Trip not found' });
    }

    const trip = tripCheck.rows[0];

    // Validate dates are within trip dates
    if (new Date(arrivalDate) < new Date(trip.start_date) || 
        new Date(departureDate) > new Date(trip.end_date)) {
      return res.status(400).json({ error: 'City dates must be within trip dates' });
    }

    // Get current max order_index
    const maxOrderResult = await pool.query(
      'SELECT COALESCE(MAX(order_index), 0) as max_order FROM trip_cities WHERE trip_id = $1',
      [tripId]
    );
    const nextOrderIndex = (maxOrderResult.rows[0].max_order || 0) + 1;

    // Check if city already added
    const existingCheck = await pool.query(
      'SELECT id FROM trip_cities WHERE trip_id = $1 AND city_id = $2',
      [tripId, cityId]
    );

    if (existingCheck.rows.length > 0) {
      return res.status(400).json({ error: 'City already added to this trip' });
    }

    // Add city to trip
    const result = await pool.query(
      `INSERT INTO trip_cities (trip_id, city_id, arrival_date, departure_date, order_index, transport_cost, accommodation_cost)
       VALUES ($1, $2, $3, $4, $5, $6, $7)
       RETURNING id, trip_id, city_id, arrival_date, departure_date, order_index, transport_cost, accommodation_cost`,
      [tripId, cityId, arrivalDate, departureDate, nextOrderIndex, transportCost, accommodationCost]
    );

    // Get city details
    const cityResult = await pool.query(
      'SELECT name, country, cost_index FROM cities WHERE id = $1',
      [cityId]
    );

    const tripCity = result.rows[0];
    const city = cityResult.rows[0];

    res.status(201).json({
      message: 'City added to trip successfully',
      tripCity: {
        id: tripCity.id,
        tripId: tripCity.trip_id,
        cityId: tripCity.city_id,
        cityName: city.name,
        country: city.country,
        arrivalDate: tripCity.arrival_date,
        departureDate: tripCity.departure_date,
        orderIndex: tripCity.order_index,
        transportCost: parseFloat(tripCity.transport_cost) || 0,
        accommodationCost: parseFloat(tripCity.accommodation_cost) || 0
      }
    });
  } catch (error) {
    console.error('Add city to trip error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Remove city from trip
router.delete('/trips/:tripId/cities/:tripCityId', async (req, res) => {
  try {
    const tripId = req.params.tripId;
    const tripCityId = req.params.tripCityId;
    const userId = req.user.userId;

    // Verify trip belongs to user
    const tripCheck = await pool.query(
      'SELECT id FROM trips WHERE id = $1 AND user_id = $2',
      [tripId, userId]
    );

    if (tripCheck.rows.length === 0) {
      return res.status(404).json({ error: 'Trip not found' });
    }

    // Delete trip city (cascade will handle activities)
    await pool.query(
      'DELETE FROM trip_cities WHERE id = $1 AND trip_id = $2',
      [tripCityId, tripId]
    );

    res.json({ message: 'City removed from trip successfully' });
  } catch (error) {
    console.error('Remove city from trip error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Reorder cities in trip
router.put('/trips/:tripId/cities/reorder', async (req, res) => {
  try {
    const tripId = req.params.tripId;
    const userId = req.user.userId;
    const { cityOrders } = req.body; // Array of { tripCityId, orderIndex }

    if (!Array.isArray(cityOrders)) {
      return res.status(400).json({ error: 'cityOrders must be an array' });
    }

    // Verify trip belongs to user
    const tripCheck = await pool.query(
      'SELECT id FROM trips WHERE id = $1 AND user_id = $2',
      [tripId, userId]
    );

    if (tripCheck.rows.length === 0) {
      return res.status(404).json({ error: 'Trip not found' });
    }

    // Update order indices
    for (const { tripCityId, orderIndex } of cityOrders) {
      await pool.query(
        'UPDATE trip_cities SET order_index = $1 WHERE id = $2 AND trip_id = $3',
        [orderIndex, tripCityId, tripId]
      );
    }

    res.json({ message: 'Cities reordered successfully' });
  } catch (error) {
    console.error('Reorder cities error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Add activity to trip
router.post('/trips/:tripId/activities', async (req, res) => {
  try {
    const tripId = req.params.tripId;
    const userId = req.user.userId;
    const { activityId, tripCityId, activityDate, startTime, notes } = req.body;

    // Validation
    if (!activityId || !activityDate) {
      return res.status(400).json({ error: 'Activity ID and activity date are required' });
    }

    // Verify trip belongs to user
    const tripCheck = await pool.query(
      'SELECT id, start_date, end_date FROM trips WHERE id = $1 AND user_id = $2',
      [tripId, userId]
    );

    if (tripCheck.rows.length === 0) {
      return res.status(404).json({ error: 'Trip not found' });
    }

    const trip = tripCheck.rows[0];

    // Validate date is within trip dates
    if (new Date(activityDate) < new Date(trip.start_date) || 
        new Date(activityDate) > new Date(trip.end_date)) {
      return res.status(400).json({ error: 'Activity date must be within trip dates' });
    }

    // Add activity to trip
    const result = await pool.query(
      `INSERT INTO trip_activities (trip_id, activity_id, trip_city_id, activity_date, start_time, notes)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING id, trip_id, activity_id, trip_city_id, activity_date, start_time, notes`,
      [tripId, activityId, tripCityId || null, activityDate, startTime || null, notes || null]
    );

    // Get activity details
    const activityResult = await pool.query(
      'SELECT name, category, cost, duration_hours, description FROM activities WHERE id = $1',
      [activityId]
    );

    const tripActivity = result.rows[0];
    const activity = activityResult.rows[0];

    res.status(201).json({
      message: 'Activity added to trip successfully',
      tripActivity: {
        id: tripActivity.id,
        tripId: tripActivity.trip_id,
        activityId: tripActivity.activity_id,
        tripCityId: tripActivity.trip_city_id,
        activityName: activity.name,
        category: activity.category,
        cost: parseFloat(activity.cost) || 0,
        durationHours: parseFloat(activity.duration_hours) || 0,
        description: activity.description,
        activityDate: tripActivity.activity_date,
        startTime: tripActivity.start_time,
        notes: tripActivity.notes
      }
    });
  } catch (error) {
    console.error('Add activity to trip error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Remove activity from trip
router.delete('/trips/:tripId/activities/:tripActivityId', async (req, res) => {
  try {
    const tripId = req.params.tripId;
    const tripActivityId = req.params.tripActivityId;
    const userId = req.user.userId;

    // Verify trip belongs to user
    const tripCheck = await pool.query(
      'SELECT id FROM trips WHERE id = $1 AND user_id = $2',
      [tripId, userId]
    );

    if (tripCheck.rows.length === 0) {
      return res.status(404).json({ error: 'Trip not found' });
    }

    // Delete trip activity
    await pool.query(
      'DELETE FROM trip_activities WHERE id = $1 AND trip_id = $2',
      [tripActivityId, tripId]
    );

    res.json({ message: 'Activity removed from trip successfully' });
  } catch (error) {
    console.error('Remove activity from trip error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

module.exports = router;

