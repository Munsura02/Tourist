-- Extended seed data with 10 activities per category for each city
-- This file adds more activities to existing cities

-- Categories: sightseeing, food, adventure, culture, nature, nightlife

-- Paris Activities (10 per category)
INSERT INTO activities (city_id, name, category, description, cost, duration_hours)
SELECT 
    (SELECT id FROM cities WHERE name = 'Paris' LIMIT 1),
    name,
    category,
    description,
    cost,
    duration_hours
FROM (VALUES
    -- Sightseeing (10)
    ('Eiffel Tower Visit', 'sightseeing', 'Visit the iconic Eiffel Tower', 25.00, 2.5),
    ('Louvre Museum', 'sightseeing', 'Explore world-famous art museum', 17.00, 4.0),
    ('Seine River Cruise', 'sightseeing', 'Scenic boat tour along the Seine', 15.00, 1.5),
    ('Notre-Dame Cathedral', 'sightseeing', 'Historic Gothic cathedral', 0.00, 1.0),
    ('Arc de Triomphe', 'sightseeing', 'Monumental arch with panoramic views', 13.00, 1.0),
    ('Montmartre & Sacré-Cœur', 'sightseeing', 'Historic hilltop neighborhood', 0.00, 2.0),
    ('Versailles Palace', 'sightseeing', 'Royal palace and gardens', 20.00, 4.0),
    ('Musée d''Orsay', 'sightseeing', 'Impressionist art museum', 16.00, 3.0),
    ('Champs-Élysées Walk', 'sightseeing', 'Famous shopping avenue', 0.00, 1.5),
    ('Latin Quarter Tour', 'sightseeing', 'Historic student district', 0.00, 2.0),
    
    -- Food (10)
    ('French Bistro Dinner', 'food', 'Traditional French meal', 45.00, 2.0),
    ('Wine Tasting', 'food', 'French wine experience', 35.00, 1.5),
    ('Croissant Making Class', 'food', 'Learn to make French pastries', 55.00, 2.5),
    ('Cheese Tasting', 'food', 'Sample French cheeses', 25.00, 1.0),
    ('Street Food Tour', 'food', 'Explore Parisian street food', 40.00, 2.5),
    ('Fine Dining Experience', 'food', 'Michelin-starred restaurant', 150.00, 3.0),
    ('Chocolate Workshop', 'food', 'French chocolate making', 45.00, 2.0),
    ('Market Food Tour', 'food', 'Local market food exploration', 50.00, 3.0),
    ('Bakery Tour', 'food', 'Visit famous Parisian bakeries', 30.00, 2.0),
    ('Cooking Class', 'food', 'Learn French cooking techniques', 75.00, 3.5),
    
    -- Adventure (10)
    ('Seine River Kayaking', 'adventure', 'Kayak along the Seine', 45.00, 2.0),
    ('Bike Tour of Paris', 'adventure', 'Cycling through the city', 30.00, 3.0),
    ('Eiffel Tower Climb', 'adventure', 'Climb the stairs to the top', 20.00, 1.5),
    ('Segway Tour', 'adventure', 'Explore Paris on Segway', 55.00, 2.0),
    ('Hot Air Balloon Ride', 'adventure', 'Balloon ride over Paris', 200.00, 1.0),
    ('Escape Room Challenge', 'adventure', 'Solve puzzles in themed room', 35.00, 1.0),
    ('Rooftop Bar Hopping', 'adventure', 'Visit rooftop bars', 60.00, 3.0),
    ('Night Photography Tour', 'adventure', 'Capture Paris at night', 40.00, 2.5),
    ('Urban Exploration', 'adventure', 'Discover hidden Paris', 25.00, 2.5),
    ('Scooter Tour', 'adventure', 'Electric scooter city tour', 40.00, 2.0)
) AS v(name, category, description, cost, duration_hours)
WHERE NOT EXISTS (
    SELECT 1 FROM activities 
    WHERE city_id = (SELECT id FROM cities WHERE name = 'Paris' LIMIT 1)
    AND name = v.name
);

-- New York Activities (10 per category)
INSERT INTO activities (city_id, name, category, description, cost, duration_hours)
SELECT 
    (SELECT id FROM cities WHERE name = 'New York' LIMIT 1),
    name,
    category,
    description,
    cost,
    duration_hours
FROM (VALUES
    -- Sightseeing (10)
    ('Statue of Liberty', 'sightseeing', 'Iconic symbol of freedom', 24.00, 3.0),
    ('Central Park Walk', 'sightseeing', 'Stroll through famous park', 0.00, 2.0),
    ('Empire State Building', 'sightseeing', 'Historic skyscraper observation deck', 38.00, 1.5),
    ('Times Square', 'sightseeing', 'Famous commercial intersection', 0.00, 1.0),
    ('Brooklyn Bridge', 'sightseeing', 'Historic suspension bridge walk', 0.00, 1.5),
    ('Metropolitan Museum', 'sightseeing', 'World-class art museum', 25.00, 3.0),
    ('High Line Park', 'sightseeing', 'Elevated park walkway', 0.00, 1.5),
    ('9/11 Memorial', 'sightseeing', 'Memorial and museum', 26.00, 2.5),
    ('One World Trade Center', 'sightseeing', 'Tallest building in NYC', 34.00, 1.5),
    ('Wall Street Tour', 'sightseeing', 'Financial district exploration', 0.00, 1.5),
    
    -- Food (10)
    ('Pizza in Brooklyn', 'food', 'Authentic New York pizza', 25.00, 1.0),
    ('Bagel Breakfast', 'food', 'Classic NYC bagels', 12.00, 0.5),
    ('Food Truck Tour', 'food', 'Sample diverse street food', 45.00, 2.5),
    ('Chinatown Food Tour', 'food', 'Explore Chinese cuisine', 50.00, 2.5),
    ('Steakhouse Dinner', 'food', 'Premium NYC steakhouse', 120.00, 2.5),
    ('Brunch Experience', 'food', 'NYC brunch culture', 40.00, 2.0),
    ('Cupcake Tour', 'food', 'Visit famous bakeries', 35.00, 2.0),
    ('Rooftop Dining', 'food', 'Dinner with city views', 90.00, 2.5),
    ('Food Market Tour', 'food', 'Explore local markets', 55.00, 3.0),
    ('Cocktail Bar Crawl', 'food', 'NYC cocktail scene', 70.00, 3.0),
    
    -- Adventure (10)
    ('Broadway Show', 'adventure', 'World-class theater performance', 120.00, 2.5),
    ('Helicopter Tour', 'adventure', 'Aerial view of Manhattan', 250.00, 0.5),
    ('Bike Tour', 'adventure', 'Cycling through NYC', 40.00, 3.0),
    ('Yankees Game', 'adventure', 'Baseball game experience', 60.00, 3.5),
    ('Escape Room', 'adventure', 'NYC-themed escape room', 35.00, 1.0),
    ('Rooftop Bar Hopping', 'adventure', 'Visit multiple rooftop bars', 80.00, 3.5),
    ('Night Photography', 'adventure', 'Capture NYC at night', 45.00, 2.5),
    ('Comedy Club', 'adventure', 'Stand-up comedy show', 30.00, 2.0),
    ('Jazz Club Night', 'adventure', 'Live jazz performance', 50.00, 2.5),
    ('Street Art Tour', 'adventure', 'Explore NYC graffiti', 30.00, 2.0)
) AS v(name, category, description, cost, duration_hours)
WHERE NOT EXISTS (
    SELECT 1 FROM activities 
    WHERE city_id = (SELECT id FROM cities WHERE name = 'New York' LIMIT 1)
    AND name = v.name
);

-- Tokyo Activities (10 per category)
INSERT INTO activities (city_id, name, category, description, cost, duration_hours)
SELECT 
    (SELECT id FROM cities WHERE name = 'Tokyo' LIMIT 1),
    name,
    category,
    description,
    cost,
    duration_hours
FROM (VALUES
    -- Sightseeing (10)
    ('Shibuya Crossing', 'sightseeing', 'Famous busy intersection', 0.00, 0.5),
    ('Tokyo Skytree', 'sightseeing', 'Tallest tower in Tokyo', 18.00, 2.0),
    ('Senso-ji Temple', 'sightseeing', 'Ancient Buddhist temple', 0.00, 1.5),
    ('Meiji Shrine', 'sightseeing', 'Shinto shrine in forest', 0.00, 1.5),
    ('Tokyo Tower', 'sightseeing', 'Iconic red tower', 12.00, 1.5),
    ('Imperial Palace', 'sightseeing', 'Emperor''s residence', 0.00, 2.0),
    ('Harajuku District', 'sightseeing', 'Fashion and culture district', 0.00, 2.0),
    ('Tsukiji Fish Market', 'sightseeing', 'Famous fish market', 0.00, 2.0),
    ('Ueno Park', 'sightseeing', 'Large public park', 0.00, 2.0),
    ('Ginza District', 'sightseeing', 'Upscale shopping area', 0.00, 2.0),
    
    -- Food (10)
    ('Sushi Omakase', 'food', 'Premium sushi experience', 120.00, 2.0),
    ('Ramen Tour', 'food', 'Sample best ramen shops', 40.00, 2.5),
    ('Izakaya Experience', 'food', 'Japanese pub dining', 50.00, 2.5),
    ('Kaiseki Dinner', 'food', 'Traditional multi-course meal', 150.00, 3.0),
    ('Street Food Tour', 'food', 'Explore Tokyo street food', 45.00, 2.5),
    ('Sake Tasting', 'food', 'Japanese sake experience', 35.00, 1.5),
    ('Wagyu Beef Dinner', 'food', 'Premium Japanese beef', 180.00, 2.5),
    ('Conveyor Belt Sushi', 'food', 'Fun sushi experience', 25.00, 1.5),
    ('Matcha Ceremony', 'food', 'Traditional tea ceremony', 30.00, 1.0),
    ('Yakitori Tour', 'food', 'Grilled skewers tour', 40.00, 2.0),
    
    -- Adventure (10)
    ('Robot Restaurant Show', 'adventure', 'Unique entertainment experience', 60.00, 1.5),
    ('Karaoke Night', 'adventure', 'Japanese karaoke experience', 35.00, 2.5),
    ('Sumo Wrestling Match', 'adventure', 'Watch sumo tournament', 80.00, 3.0),
    ('Mario Kart Tour', 'adventure', 'Street go-karting', 70.00, 1.5),
    ('Escape Room', 'adventure', 'Tokyo-themed puzzles', 30.00, 1.0),
    ('Nightlife Tour', 'adventure', 'Explore Tokyo nightlife', 60.00, 3.5),
    ('Anime Shopping', 'adventure', 'Akihabara district tour', 0.00, 2.5),
    ('Onsen Experience', 'adventure', 'Traditional hot spring', 25.00, 2.0),
    ('Photography Tour', 'adventure', 'Capture Tokyo scenes', 40.00, 2.5),
    ('Virtual Reality Arcade', 'adventure', 'VR gaming experience', 35.00, 1.5)
) AS v(name, category, description, cost, duration_hours)
WHERE NOT EXISTS (
    SELECT 1 FROM activities 
    WHERE city_id = (SELECT id FROM cities WHERE name = 'Tokyo' LIMIT 1)
    AND name = v.name
);

