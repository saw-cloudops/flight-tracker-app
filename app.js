// ========================================
// AIRPLANE TRACKER APP - Node.js Backend
// ========================================

const express = require('express');
const axios = require('axios');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors()); // Allow cross-origin requests
app.use(express.json());

// Mock Data - စစ်မှန်တဲ့ API မသုံးချင်ရင် အောက်က data သုံးမယ်
const mockFlights = [
  {
    flight_id: 'SQ001',
    airline: 'Singapore Airlines',
    departure: 'Singapore (SIN)',
    arrival: 'London (LHR)',
    status: 'In Flight',
    altitude: '35000 ft',
    speed: '550 mph',
    latitude: 25.2048,
    longitude: 55.2708
  },
  {
    flight_id: 'TR819',
    airline: 'Scoot',
    departure: 'Singapore (SIN)',
    arrival: 'Bangkok (BKK)',
    status: 'Landed',
    altitude: '0 ft',
    speed: '0 mph',
    latitude: 13.6900,
    longitude: 100.7501
  },
  {
    flight_id: 'MI205',
    airline: 'SilkAir',
    departure: 'Singapore (SIN)',
    arrival: 'Yangon (RGN)',
    status: 'Boarding',
    altitude: '0 ft',
    speed: '0 mph',
    latitude: 1.3521,
    longitude: 103.8198
  }
];

// ========================================
// ROUTES (API Endpoints)
// ========================================

// Health Check - Server running လား check လုပ်ဖို့
app.get('/health', (req, res) => {
  res.status(200).json({ 
    status: 'OK', 
    message: 'Airplane Tracker API is running!',
    timestamp: new Date().toISOString()
  });
});

// Get all flights
app.get('/api/flights', (req, res) => {
  console.log('📡 Fetching all flights...');
  
  // Real-world scenario: ဒီမှာ external API ကို call လုပ်မယ်
  // Example: OpenSky Network API or AviationStack API
  // ဒါပေမယ့် demo အတွက် mock data return ပြန်မယ်
  
  res.status(200).json({
    success: true,
    count: mockFlights.length,
    data: mockFlights
  });
});

// Get single flight by ID
app.get('/api/flights/:id', (req, res) => {
  const flightId = req.params.id.toUpperCase();
  console.log(`🔍 Searching for flight: ${flightId}`);
  
  const flight = mockFlights.find(f => f.flight_id === flightId);
  
  if (!flight) {
    return res.status(404).json({
      success: false,
      message: `Flight ${flightId} not found`
    });
  }
  
  res.status(200).json({
    success: true,
    data: flight
  });
});

// Search flights by airline
app.get('/api/search', (req, res) => {
  const airline = req.query.airline;
  
  if (!airline) {
    return res.status(400).json({
      success: false,
      message: 'Please provide airline parameter'
    });
  }
  
  const results = mockFlights.filter(f => 
    f.airline.toLowerCase().includes(airline.toLowerCase())
  );
  
  res.status(200).json({
    success: true,
    count: results.length,
    data: results
  });
});

// Root route
app.get('/', (req, res) => {
  res.send(`
    <html>
      <head>
        <title>Airplane Tracker API</title>
        <style>
          body { 
            font-family: Arial, sans-serif; 
            max-width: 800px; 
            margin: 50px auto;
            padding: 20px;
          }
          h1 { color: #2c3e50; }
          code { 
            background: #f4f4f4; 
            padding: 2px 6px; 
            border-radius: 3px;
          }
          .endpoint { 
            background: #e8f5e9; 
            padding: 10px; 
            margin: 10px 0;
            border-radius: 5px;
          }
        </style>
      </head>
      <body>
        <h1>✈️ Airplane Tracker API</h1>
        <p>Welcome to the Airplane Tracker API! Here are the available endpoints:</p>
        
        <div class="endpoint">
          <strong>GET /health</strong><br>
          Check if API is running
        </div>
        
        <div class="endpoint">
          <strong>GET /api/flights</strong><br>
          Get all flights
        </div>
        
        <div class="endpoint">
          <strong>GET /api/flights/:id</strong><br>
          Get single flight (Example: /api/flights/SQ001)
        </div>
        
        <div class="endpoint">
          <strong>GET /api/search?airline=Singapore</strong><br>
          Search flights by airline
        </div>
      </body>
    </html>
  `);
});

// 404 Handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found'
  });
});

// Error Handler
app.use((err, req, res, next) => {
  console.error('❌ Error:', err.message);
  res.status(500).json({
    success: false,
    message: 'Internal Server Error',
    error: process.env.NODE_ENV === 'development' ? err.message : undefined
  });
});

// Start Server
app.listen(PORT, () => {
  console.log(`
  ✈️  Airplane Tracker API Started!
  🌐 Server running on http://localhost:${PORT}
  📡 Health check: http://localhost:${PORT}/health
  🛫 All flights: http://localhost:${PORT}/api/flights
  `);
});

module.exports = app;
