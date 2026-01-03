// Activities Routes
const express = require('express');
const pool = require('../config/database');

const router = express.Router();

// Get activities (with optional filters)
// cityId is required - only fetch activities for a specific city
router.get('/', async (req, res) => {
  try {
    const { cityId, category, search, limit = 100 } = req.query;
    
    // Require cityId - return error if not provided
    if (!cityId) {
      return res.status(400).json({ error: 'cityId is required to fetch activities' });
    }
    
    let query = `
      SELECT DISTINCT
        a.id,
        a.city_id,
        a.name,
        a.category,
        a.description,
        a.cost,
        a.duration_hours,
        c.name as city_name,
        c.country
      FROM activities a
      INNER JOIN cities c ON a.city_id = c.id
      WHERE a.city_id = $1
    `;
    
    const params = [cityId];
    let paramCount = 1;
    
    if (category) {
      paramCount++;
      query += ` AND LOWER(a.category) = $${paramCount}`;
      params.push(category.toLowerCase());
    }
    
    if (search) {
      paramCount++;
      query += ` AND (LOWER(a.name) LIKE $${paramCount} OR LOWER(a.description) LIKE $${paramCount})`;
      params.push(`%${search.toLowerCase()}%`);
    }
    
      query += ` ORDER BY a.cost ASC, a.name ASC LIMIT $${paramCount + 1}`;
      params.push(parseInt(limit));
      
      const result = await pool.query(query, params);
      
      // Deduplicate by activity ID to prevent any duplicates
      const seenIds = new Set();
      const uniqueRows = result.rows.filter(row => {
        if (seenIds.has(row.id)) {
          return false;
        }
        seenIds.add(row.id);
        return true;
      });
      
      const activities = uniqueRows.map(activity => ({
      id: activity.id,
      cityId: activity.city_id,
      cityName: activity.city_name,
      country: activity.country,
      name: activity.name,
      category: activity.category,
      description: activity.description,
      cost: parseFloat(activity.cost) || 0,
      durationHours: parseFloat(activity.duration_hours) || 0
    }));
    
    res.json({ activities });
  } catch (error) {
    console.error('Get activities error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get activities by city
router.get('/city/:cityId', async (req, res) => {
  try {
    const cityId = req.params.cityId;
    const { category } = req.query;
    
    let query = `
      SELECT 
        a.id,
        a.city_id,
        a.name,
        a.category,
        a.description,
        a.cost,
        a.duration_hours
      FROM activities a
      WHERE a.city_id = $1
    `;
    
    const params = [cityId];
    
    if (category) {
      query += ` AND LOWER(a.category) = $2`;
      params.push(category.toLowerCase());
    }
    
    query += ` ORDER BY a.category, a.name ASC`;
    
    const result = await pool.query(query, params);
    
    const activities = result.rows.map(activity => ({
      id: activity.id,
      cityId: activity.city_id,
      name: activity.name,
      category: activity.category,
      description: activity.description,
      cost: parseFloat(activity.cost) || 0,
      durationHours: parseFloat(activity.duration_hours) || 0
    }));
    
    res.json({ activities });
  } catch (error) {
    console.error('Get city activities error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get activity categories
router.get('/categories', async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT DISTINCT category FROM activities ORDER BY category ASC'
    );
    
    const categories = result.rows.map(row => row.category);
    res.json({ categories });
  } catch (error) {
    console.error('Get categories error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

module.exports = router;

