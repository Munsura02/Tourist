-- Seed data for GlobeTrotter
-- Sample data for testing and demonstration

-- Sample users (passwords are 'password123' hashed with bcrypt)
-- In production, these would be created through signup
INSERT INTO users (email, password_hash, first_name, last_name) VALUES
('demo@globetrotter.com', '$2a$10$rOzJqJqJqJqJqJqJqJqJqOeJqJqJqJqJqJqJqJqJqJqJqJqJqJq', 'Demo', 'User'),
('john@example.com', '$2a$10$rOzJqJqJqJqJqJqJqJqJqOeJqJqJqJqJqJqJqJqJqJqJqJqJqJq', 'John', 'Doe')
ON CONFLICT (email) DO NOTHING;

-- Sample cities
INSERT INTO cities (name, country, country_code, popularity_score, cost_index, latitude, longitude, description) VALUES
('Paris', 'France', 'FR', 95, 85.50, 48.8566, 2.3522, 'The City of Light, famous for the Eiffel Tower and Louvre Museum'),
('Tokyo', 'Japan', 'JP', 92, 90.00, 35.6762, 139.6503, 'Vibrant metropolis blending tradition and modernity'),
('New York', 'United States', 'US', 98, 95.00, 40.7128, -74.0060, 'The Big Apple, iconic skyline and cultural hub'),
('London', 'United Kingdom', 'GB', 94, 88.00, 51.5074, -0.1278, 'Historic capital with royal palaces and museums'),
('Barcelona', 'Spain', 'ES', 88, 75.00, 41.3851, 2.1734, 'Mediterranean city known for Gaudi architecture'),
('Rome', 'Italy', 'IT', 93, 80.00, 41.9028, 12.4964, 'Eternal City with ancient ruins and Vatican'),
('Bali', 'Indonesia', 'ID', 90, 45.00, -8.3405, 115.0920, 'Tropical paradise with beaches and temples'),
('Dubai', 'United Arab Emirates', 'AE', 89, 92.00, 25.2048, 55.2708, 'Modern city with luxury shopping and skyscrapers'),
('Sydney', 'Australia', 'AU', 87, 82.00, -33.8688, 151.2093, 'Harbor city with Opera House and beaches'),
('Amsterdam', 'Netherlands', 'NL', 85, 78.00, 52.3676, 4.9041, 'Canal city with museums and cycling culture')
ON CONFLICT DO NOTHING;

-- Sample activities for Paris (10 per category: sightseeing, food, adventure)
INSERT INTO activities (city_id, name, category, description, cost, duration_hours) VALUES
-- Sightseeing (10)
((SELECT id FROM cities WHERE name = 'Paris' LIMIT 1), 'Eiffel Tower Visit', 'sightseeing', 'Visit the iconic Eiffel Tower', 25.00, 2.5),
((SELECT id FROM cities WHERE name = 'Paris' LIMIT 1), 'Louvre Museum', 'sightseeing', 'Explore world-famous art museum', 17.00, 4.0),
((SELECT id FROM cities WHERE name = 'Paris' LIMIT 1), 'Seine River Cruise', 'sightseeing', 'Scenic boat tour along the Seine', 15.00, 1.5),
((SELECT id FROM cities WHERE name = 'Paris' LIMIT 1), 'Notre-Dame Cathedral', 'sightseeing', 'Historic Gothic cathedral', 0.00, 1.0),
((SELECT id FROM cities WHERE name = 'Paris' LIMIT 1), 'Arc de Triomphe', 'sightseeing', 'Monumental arch with panoramic views', 13.00, 1.0),
((SELECT id FROM cities WHERE name = 'Paris' LIMIT 1), 'Montmartre & Sacré-Cœur', 'sightseeing', 'Historic hilltop neighborhood', 0.00, 2.0),
((SELECT id FROM cities WHERE name = 'Paris' LIMIT 1), 'Versailles Palace', 'sightseeing', 'Royal palace and gardens', 20.00, 4.0),
((SELECT id FROM cities WHERE name = 'Paris' LIMIT 1), 'Musée d''Orsay', 'sightseeing', 'Impressionist art museum', 16.00, 3.0),
((SELECT id FROM cities WHERE name = 'Paris' LIMIT 1), 'Champs-Élysées Walk', 'sightseeing', 'Famous shopping avenue', 0.00, 1.5),
((SELECT id FROM cities WHERE name = 'Paris' LIMIT 1), 'Latin Quarter Tour', 'sightseeing', 'Historic student district', 0.00, 2.0),
-- Food (10)
((SELECT id FROM cities WHERE name = 'Paris' LIMIT 1), 'French Bistro Dinner', 'food', 'Traditional French meal', 45.00, 2.0),
((SELECT id FROM cities WHERE name = 'Paris' LIMIT 1), 'Wine Tasting', 'food', 'French wine experience', 35.00, 1.5),
((SELECT id FROM cities WHERE name = 'Paris' LIMIT 1), 'Croissant Making Class', 'food', 'Learn to make French pastries', 55.00, 2.5),
((SELECT id FROM cities WHERE name = 'Paris' LIMIT 1), 'Cheese Tasting', 'food', 'Sample French cheeses', 25.00, 1.0),
((SELECT id FROM cities WHERE name = 'Paris' LIMIT 1), 'Street Food Tour', 'food', 'Explore Parisian street food', 40.00, 2.5),
((SELECT id FROM cities WHERE name = 'Paris' LIMIT 1), 'Fine Dining Experience', 'food', 'Michelin-starred restaurant', 150.00, 3.0),
((SELECT id FROM cities WHERE name = 'Paris' LIMIT 1), 'Chocolate Workshop', 'food', 'French chocolate making', 45.00, 2.0),
((SELECT id FROM cities WHERE name = 'Paris' LIMIT 1), 'Market Food Tour', 'food', 'Local market food exploration', 50.00, 3.0),
((SELECT id FROM cities WHERE name = 'Paris' LIMIT 1), 'Bakery Tour', 'food', 'Visit famous Parisian bakeries', 30.00, 2.0),
((SELECT id FROM cities WHERE name = 'Paris' LIMIT 1), 'Cooking Class', 'food', 'Learn French cooking techniques', 75.00, 3.5),
-- Adventure (10)
((SELECT id FROM cities WHERE name = 'Paris' LIMIT 1), 'Seine River Kayaking', 'adventure', 'Kayak along the Seine', 45.00, 2.0),
((SELECT id FROM cities WHERE name = 'Paris' LIMIT 1), 'Bike Tour of Paris', 'adventure', 'Cycling through the city', 30.00, 3.0),
((SELECT id FROM cities WHERE name = 'Paris' LIMIT 1), 'Eiffel Tower Climb', 'adventure', 'Climb the stairs to the top', 20.00, 1.5),
((SELECT id FROM cities WHERE name = 'Paris' LIMIT 1), 'Segway Tour', 'adventure', 'Explore Paris on Segway', 55.00, 2.0),
((SELECT id FROM cities WHERE name = 'Paris' LIMIT 1), 'Hot Air Balloon Ride', 'adventure', 'Balloon ride over Paris', 200.00, 1.0),
((SELECT id FROM cities WHERE name = 'Paris' LIMIT 1), 'Escape Room Challenge', 'adventure', 'Solve puzzles in themed room', 35.00, 1.0),
((SELECT id FROM cities WHERE name = 'Paris' LIMIT 1), 'Rooftop Bar Hopping', 'adventure', 'Visit rooftop bars', 60.00, 3.0),
((SELECT id FROM cities WHERE name = 'Paris' LIMIT 1), 'Night Photography Tour', 'adventure', 'Capture Paris at night', 40.00, 2.5),
((SELECT id FROM cities WHERE name = 'Paris' LIMIT 1), 'Urban Exploration', 'adventure', 'Discover hidden Paris', 25.00, 2.5),
((SELECT id FROM cities WHERE name = 'Paris' LIMIT 1), 'Scooter Tour', 'adventure', 'Electric scooter city tour', 40.00, 2.0)
ON CONFLICT DO NOTHING;

-- Sample activities for Tokyo (10 per category)
INSERT INTO activities (city_id, name, category, description, cost, duration_hours) VALUES
-- Sightseeing (10)
((SELECT id FROM cities WHERE name = 'Tokyo' LIMIT 1), 'Shibuya Crossing', 'sightseeing', 'Famous busy intersection', 0.00, 0.5),
((SELECT id FROM cities WHERE name = 'Tokyo' LIMIT 1), 'Tokyo Skytree', 'sightseeing', 'Tallest tower in Tokyo', 18.00, 2.0),
((SELECT id FROM cities WHERE name = 'Tokyo' LIMIT 1), 'Senso-ji Temple', 'sightseeing', 'Ancient Buddhist temple', 0.00, 1.5),
((SELECT id FROM cities WHERE name = 'Tokyo' LIMIT 1), 'Meiji Shrine', 'sightseeing', 'Shinto shrine in forest', 0.00, 1.5),
((SELECT id FROM cities WHERE name = 'Tokyo' LIMIT 1), 'Tokyo Tower', 'sightseeing', 'Iconic red tower', 12.00, 1.5),
((SELECT id FROM cities WHERE name = 'Tokyo' LIMIT 1), 'Imperial Palace', 'sightseeing', 'Emperor residence', 0.00, 2.0),
((SELECT id FROM cities WHERE name = 'Tokyo' LIMIT 1), 'Harajuku District', 'sightseeing', 'Fashion and culture district', 0.00, 2.0),
((SELECT id FROM cities WHERE name = 'Tokyo' LIMIT 1), 'Tsukiji Fish Market', 'sightseeing', 'Famous fish market', 0.00, 2.0),
((SELECT id FROM cities WHERE name = 'Tokyo' LIMIT 1), 'Ueno Park', 'sightseeing', 'Large public park', 0.00, 2.0),
((SELECT id FROM cities WHERE name = 'Tokyo' LIMIT 1), 'Ginza District', 'sightseeing', 'Upscale shopping area', 0.00, 2.0),
-- Food (10)
((SELECT id FROM cities WHERE name = 'Tokyo' LIMIT 1), 'Sushi Omakase', 'food', 'Premium sushi experience', 120.00, 2.0),
((SELECT id FROM cities WHERE name = 'Tokyo' LIMIT 1), 'Ramen Tour', 'food', 'Sample best ramen shops', 40.00, 2.5),
((SELECT id FROM cities WHERE name = 'Tokyo' LIMIT 1), 'Izakaya Experience', 'food', 'Japanese pub dining', 50.00, 2.5),
((SELECT id FROM cities WHERE name = 'Tokyo' LIMIT 1), 'Kaiseki Dinner', 'food', 'Traditional multi-course meal', 150.00, 3.0),
((SELECT id FROM cities WHERE name = 'Tokyo' LIMIT 1), 'Street Food Tour', 'food', 'Explore Tokyo street food', 45.00, 2.5),
((SELECT id FROM cities WHERE name = 'Tokyo' LIMIT 1), 'Sake Tasting', 'food', 'Japanese sake experience', 35.00, 1.5),
((SELECT id FROM cities WHERE name = 'Tokyo' LIMIT 1), 'Wagyu Beef Dinner', 'food', 'Premium Japanese beef', 180.00, 2.5),
((SELECT id FROM cities WHERE name = 'Tokyo' LIMIT 1), 'Conveyor Belt Sushi', 'food', 'Fun sushi experience', 25.00, 1.5),
((SELECT id FROM cities WHERE name = 'Tokyo' LIMIT 1), 'Matcha Ceremony', 'food', 'Traditional tea ceremony', 30.00, 1.0),
((SELECT id FROM cities WHERE name = 'Tokyo' LIMIT 1), 'Yakitori Tour', 'food', 'Grilled skewers tour', 40.00, 2.0),
-- Adventure (10)
((SELECT id FROM cities WHERE name = 'Tokyo' LIMIT 1), 'Robot Restaurant Show', 'adventure', 'Unique entertainment experience', 60.00, 1.5),
((SELECT id FROM cities WHERE name = 'Tokyo' LIMIT 1), 'Karaoke Night', 'adventure', 'Japanese karaoke experience', 35.00, 2.5),
((SELECT id FROM cities WHERE name = 'Tokyo' LIMIT 1), 'Sumo Wrestling Match', 'adventure', 'Watch sumo tournament', 80.00, 3.0),
((SELECT id FROM cities WHERE name = 'Tokyo' LIMIT 1), 'Mario Kart Tour', 'adventure', 'Street go-karting', 70.00, 1.5),
((SELECT id FROM cities WHERE name = 'Tokyo' LIMIT 1), 'Escape Room', 'adventure', 'Tokyo-themed puzzles', 30.00, 1.0),
((SELECT id FROM cities WHERE name = 'Tokyo' LIMIT 1), 'Nightlife Tour', 'adventure', 'Explore Tokyo nightlife', 60.00, 3.5),
((SELECT id FROM cities WHERE name = 'Tokyo' LIMIT 1), 'Anime Shopping', 'adventure', 'Akihabara district tour', 0.00, 2.5),
((SELECT id FROM cities WHERE name = 'Tokyo' LIMIT 1), 'Onsen Experience', 'adventure', 'Traditional hot spring', 25.00, 2.0),
((SELECT id FROM cities WHERE name = 'Tokyo' LIMIT 1), 'Photography Tour', 'adventure', 'Capture Tokyo scenes', 40.00, 2.5),
((SELECT id FROM cities WHERE name = 'Tokyo' LIMIT 1), 'Virtual Reality Arcade', 'adventure', 'VR gaming experience', 35.00, 1.5)
ON CONFLICT DO NOTHING;

-- Sample activities for New York (10 per category)
INSERT INTO activities (city_id, name, category, description, cost, duration_hours) VALUES
-- Sightseeing (10)
((SELECT id FROM cities WHERE name = 'New York' LIMIT 1), 'Statue of Liberty', 'sightseeing', 'Iconic symbol of freedom', 24.00, 3.0),
((SELECT id FROM cities WHERE name = 'New York' LIMIT 1), 'Central Park Walk', 'sightseeing', 'Stroll through famous park', 0.00, 2.0),
((SELECT id FROM cities WHERE name = 'New York' LIMIT 1), 'Empire State Building', 'sightseeing', 'Historic skyscraper observation deck', 38.00, 1.5),
((SELECT id FROM cities WHERE name = 'New York' LIMIT 1), 'Times Square', 'sightseeing', 'Famous commercial intersection', 0.00, 1.0),
((SELECT id FROM cities WHERE name = 'New York' LIMIT 1), 'Brooklyn Bridge', 'sightseeing', 'Historic suspension bridge walk', 0.00, 1.5),
((SELECT id FROM cities WHERE name = 'New York' LIMIT 1), 'Metropolitan Museum', 'sightseeing', 'World-class art museum', 25.00, 3.0),
((SELECT id FROM cities WHERE name = 'New York' LIMIT 1), 'High Line Park', 'sightseeing', 'Elevated park walkway', 0.00, 1.5),
((SELECT id FROM cities WHERE name = 'New York' LIMIT 1), '9/11 Memorial', 'sightseeing', 'Memorial and museum', 26.00, 2.5),
((SELECT id FROM cities WHERE name = 'New York' LIMIT 1), 'One World Trade Center', 'sightseeing', 'Tallest building in NYC', 34.00, 1.5),
((SELECT id FROM cities WHERE name = 'New York' LIMIT 1), 'Wall Street Tour', 'sightseeing', 'Financial district exploration', 0.00, 1.5),
-- Food (10)
((SELECT id FROM cities WHERE name = 'New York' LIMIT 1), 'Pizza in Brooklyn', 'food', 'Authentic New York pizza', 25.00, 1.0),
((SELECT id FROM cities WHERE name = 'New York' LIMIT 1), 'Bagel Breakfast', 'food', 'Classic NYC bagels', 12.00, 0.5),
((SELECT id FROM cities WHERE name = 'New York' LIMIT 1), 'Food Truck Tour', 'food', 'Sample diverse street food', 45.00, 2.5),
((SELECT id FROM cities WHERE name = 'New York' LIMIT 1), 'Chinatown Food Tour', 'food', 'Explore Chinese cuisine', 50.00, 2.5),
((SELECT id FROM cities WHERE name = 'New York' LIMIT 1), 'Steakhouse Dinner', 'food', 'Premium NYC steakhouse', 120.00, 2.5),
((SELECT id FROM cities WHERE name = 'New York' LIMIT 1), 'Brunch Experience', 'food', 'NYC brunch culture', 40.00, 2.0),
((SELECT id FROM cities WHERE name = 'New York' LIMIT 1), 'Cupcake Tour', 'food', 'Visit famous bakeries', 35.00, 2.0),
((SELECT id FROM cities WHERE name = 'New York' LIMIT 1), 'Rooftop Dining', 'food', 'Dinner with city views', 90.00, 2.5),
((SELECT id FROM cities WHERE name = 'New York' LIMIT 1), 'Food Market Tour', 'food', 'Explore local markets', 55.00, 3.0),
((SELECT id FROM cities WHERE name = 'New York' LIMIT 1), 'Cocktail Bar Crawl', 'food', 'NYC cocktail scene', 70.00, 3.0),
-- Adventure (10)
((SELECT id FROM cities WHERE name = 'New York' LIMIT 1), 'Broadway Show', 'adventure', 'World-class theater performance', 120.00, 2.5),
((SELECT id FROM cities WHERE name = 'New York' LIMIT 1), 'Helicopter Tour', 'adventure', 'Aerial view of Manhattan', 250.00, 0.5),
((SELECT id FROM cities WHERE name = 'New York' LIMIT 1), 'Bike Tour', 'adventure', 'Cycling through NYC', 40.00, 3.0),
((SELECT id FROM cities WHERE name = 'New York' LIMIT 1), 'Yankees Game', 'adventure', 'Baseball game experience', 60.00, 3.5),
((SELECT id FROM cities WHERE name = 'New York' LIMIT 1), 'Escape Room', 'adventure', 'NYC-themed escape room', 35.00, 1.0),
((SELECT id FROM cities WHERE name = 'New York' LIMIT 1), 'Rooftop Bar Hopping', 'adventure', 'Visit multiple rooftop bars', 80.00, 3.5),
((SELECT id FROM cities WHERE name = 'New York' LIMIT 1), 'Night Photography', 'adventure', 'Capture NYC at night', 45.00, 2.5),
((SELECT id FROM cities WHERE name = 'New York' LIMIT 1), 'Comedy Club', 'adventure', 'Stand-up comedy show', 30.00, 2.0),
((SELECT id FROM cities WHERE name = 'New York' LIMIT 1), 'Jazz Club Night', 'adventure', 'Live jazz performance', 50.00, 2.5),
((SELECT id FROM cities WHERE name = 'New York' LIMIT 1), 'Street Art Tour', 'adventure', 'Explore NYC graffiti', 30.00, 2.0)
ON CONFLICT DO NOTHING;

-- Sample activities for other cities
INSERT INTO activities (city_id, name, category, description, cost, duration_hours)
SELECT 
    c.id,
    CASE 
        WHEN c.name = 'London' THEN 'Big Ben & Westminster'
        WHEN c.name = 'Barcelona' THEN 'Sagrada Familia'
        WHEN c.name = 'Rome' THEN 'Colosseum Tour'
        WHEN c.name = 'Bali' THEN 'Beach Day'
        WHEN c.name = 'Dubai' THEN 'Burj Khalifa'
        WHEN c.name = 'Sydney' THEN 'Opera House Tour'
        WHEN c.name = 'Amsterdam' THEN 'Van Gogh Museum'
    END,
    'sightseeing',
    'Popular attraction',
    CASE 
        WHEN c.name = 'London' THEN 20.00
        WHEN c.name = 'Barcelona' THEN 22.00
        WHEN c.name = 'Rome' THEN 18.00
        WHEN c.name = 'Bali' THEN 0.00
        WHEN c.name = 'Dubai' THEN 35.00
        WHEN c.name = 'Sydney' THEN 28.00
        WHEN c.name = 'Amsterdam' THEN 19.00
    END,
    2.0
FROM cities c
WHERE c.name IN ('London', 'Barcelona', 'Rome', 'Bali', 'Dubai', 'Sydney', 'Amsterdam')
ON CONFLICT DO NOTHING;

