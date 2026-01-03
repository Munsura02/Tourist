// Cities Routes
const express = require('express');
const pool = require('../config/database');

const router = express.Router();

// Get all cities (with optional search)
router.get('/', async (req, res) => {
  try {
    const { search, limit = 50 } = req.query;
    
    let query = `
      SELECT DISTINCT
        id,
        name,
        country,
        country_code,
        popularity_score,
        cost_index,
        latitude,
        longitude,
        description
      FROM cities
    `;
    
    const params = [];
    
    if (search) {
      query += ` WHERE LOWER(name) LIKE $1 OR LOWER(country) LIKE $1`;
      params.push(`%${search.toLowerCase()}%`);
    }
    
    query += ` ORDER BY popularity_score DESC, name ASC LIMIT $${params.length + 1}`;
    params.push(parseInt(limit));
    
    const result = await pool.query(query, params);
    
    // Deduplicate cities by ID to prevent any duplicates
    const seenIds = new Set();
    const uniqueRows = result.rows.filter(row => {
      if (seenIds.has(row.id)) {
        return false;
      }
      seenIds.add(row.id);
      return true;
    });
    
    const cities = uniqueRows.map(city => ({
      id: city.id,
      name: city.name,
      country: city.country,
      countryCode: city.country_code,
      popularityScore: city.popularity_score,
      costIndex: parseFloat(city.cost_index) || 0,
      latitude: city.latitude ? parseFloat(city.latitude) : null,
      longitude: city.longitude ? parseFloat(city.longitude) : null,
      description: city.description
    }));
    
    res.json({ cities });
  } catch (error) {
    console.error('Get cities error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get a single city by ID
router.get('/:id', async (req, res) => {
  try {
    const cityId = req.params.id;
    
    const result = await pool.query(
      `SELECT 
        id,
        name,
        country,
        country_code,
        popularity_score,
        cost_index,
        latitude,
        longitude,
        description
       FROM cities
       WHERE id = $1`,
      [cityId]
    );
    
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'City not found' });
    }
    
    const city = result.rows[0];
    res.json({
      city: {
        id: city.id,
        name: city.name,
        country: city.country,
        countryCode: city.country_code,
        popularityScore: city.popularity_score,
        costIndex: parseFloat(city.cost_index) || 0,
        latitude: city.latitude ? parseFloat(city.latitude) : null,
        longitude: city.longitude ? parseFloat(city.longitude) : null,
        description: city.description
      }
    });
  } catch (error) {
    console.error('Get city error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

module.exports = router;

