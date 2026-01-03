// Trips Routes
const express = require('express');
const pool = require('../config/database');
const { authenticateToken } = require('../middleware/auth');
const crypto = require('crypto');

const router = express.Router();

// All routes require authentication
router.use(authenticateToken);

// Create a new trip
router.post('/', async (req, res) => {
  try {
    const { name, description, startDate, endDate } = req.body;
    const userId = req.user.userId;

    // Validation
    if (!name || !startDate || !endDate) {
      return res.status(400).json({ error: 'Trip name, start date, and end date are required' });
    }

    // Validate dates
    const start = new Date(startDate);
    const end = new Date(endDate);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (isNaN(start.getTime()) || isNaN(end.getTime())) {
      return res.status(400).json({ error: 'Invalid date format' });
    }

    if (start < today) {
      return res.status(400).json({ error: 'Start date cannot be in the past' });
    }

    if (end < start) {
      return res.status(400).json({ error: 'End date must be after start date' });
    }

    // Generate unique public slug (for future shared itinerary feature)
    const publicSlug = crypto.randomBytes(16).toString('hex');

    // Create trip
    const result = await pool.query(
      `INSERT INTO trips (user_id, name, description, start_date, end_date, public_slug)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING id, name, description, start_date, end_date, is_public, public_slug, created_at, updated_at`,
      [userId, name, description || null, startDate, endDate, publicSlug]
    );

    const trip = result.rows[0];

    res.status(201).json({
      message: 'Trip created successfully',
      trip: {
        id: trip.id,
        name: trip.name,
        description: trip.description,
        startDate: trip.start_date,
        endDate: trip.end_date,
        isPublic: trip.is_public,
        publicSlug: trip.public_slug,
        createdAt: trip.created_at,
        updatedAt: trip.updated_at
      }
    });
  } catch (error) {
    console.error('Create trip error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get all trips for the authenticated user
router.get('/', async (req, res) => {
  try {
    const userId = req.user.userId;

    const result = await pool.query(
      `SELECT 
        t.id,
        t.name,
        t.description,
        t.start_date,
        t.end_date,
        t.is_public,
        t.public_slug,
        t.created_at,
        t.updated_at,
        COUNT(DISTINCT tc.id) as city_count
       FROM trips t
       LEFT JOIN trip_cities tc ON t.id = tc.trip_id
       WHERE t.user_id = $1
       GROUP BY t.id
       ORDER BY t.created_at DESC`,
      [userId]
    );

    const trips = result.rows.map(trip => ({
      id: trip.id,
      name: trip.name,
      description: trip.description,
      startDate: trip.start_date,
      endDate: trip.end_date,
      isPublic: trip.is_public,
      publicSlug: trip.public_slug,
      cityCount: parseInt(trip.city_count) || 0,
      createdAt: trip.created_at,
      updatedAt: trip.updated_at
    }));

    res.json({ trips });
  } catch (error) {
    console.error('Get trips error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get a single trip by ID
router.get('/:id', async (req, res) => {
  try {
    const tripId = req.params.id;
    const userId = req.user.userId;

    const result = await pool.query(
      `SELECT 
        t.id,
        t.name,
        t.description,
        t.start_date,
        t.end_date,
        t.is_public,
        t.public_slug,
        t.created_at,
        t.updated_at
       FROM trips t
       WHERE t.id = $1 AND t.user_id = $2`,
      [tripId, userId]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Trip not found' });
    }

    const trip = result.rows[0];
    res.json({
      trip: {
        id: trip.id,
        name: trip.name,
        description: trip.description,
        startDate: trip.start_date,
        endDate: trip.end_date,
        isPublic: trip.is_public,
        publicSlug: trip.public_slug,
        createdAt: trip.created_at,
        updatedAt: trip.updated_at
      }
    });
  } catch (error) {
    console.error('Get trip error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Delete a trip
router.delete('/:id', async (req, res) => {
  try {
    const tripId = req.params.id;
    const userId = req.user.userId;

    // Verify trip belongs to user
    const checkResult = await pool.query(
      'SELECT id FROM trips WHERE id = $1 AND user_id = $2',
      [tripId, userId]
    );

    if (checkResult.rows.length === 0) {
      return res.status(404).json({ error: 'Trip not found' });
    }

    // Delete trip (cascade will handle related records)
    await pool.query('DELETE FROM trips WHERE id = $1', [tripId]);

    res.json({ message: 'Trip deleted successfully' });
  } catch (error) {
    console.error('Delete trip error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

module.exports = router;

