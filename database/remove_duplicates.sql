-- Remove duplicate cities and activities from database
-- Run this in Supabase SQL Editor if you have duplicates

-- Remove duplicate cities (keep the one with the lowest ID)
DELETE FROM cities
WHERE id NOT IN (
    SELECT MIN(id)
    FROM cities
    GROUP BY name, country
);

-- Remove duplicate activities (keep the one with the lowest ID)
DELETE FROM activities
WHERE id NOT IN (
    SELECT MIN(id)
    FROM activities
    GROUP BY city_id, name, category
);

-- Verify no duplicates remain
SELECT 
    name, 
    country, 
    COUNT(*) as count
FROM cities
GROUP BY name, country
HAVING COUNT(*) > 1;

-- Should return no rows if no duplicates

SELECT 
    city_id, 
    name, 
    category, 
    COUNT(*) as count
FROM activities
GROUP BY city_id, name, category
HAVING COUNT(*) > 1;

-- Should return no rows if no duplicates

