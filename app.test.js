// ========================================
// TEST FILE - Unit & Integration Tests
// ========================================

const request = require('supertest');
const app = require('./app');

describe('Airplane Tracker API Tests', () => {
  
  // Test 1: Health Check
  describe('GET /health', () => {
    it('should return 200 and status OK', async () => {
      const response = await request(app)
        .get('/health')
        .expect(200);
      
      expect(response.body.status).toBe('OK');
      expect(response.body.message).toContain('running');
    });
  });

  // Test 2: Get All Flights
  describe('GET /api/flights', () => {
    it('should return all flights', async () => {
      const response = await request(app)
        .get('/api/flights')
        .expect(200);
      
      expect(response.body.success).toBe(true);
      expect(response.body.data).toBeInstanceOf(Array);
      expect(response.body.count).toBeGreaterThan(0);
    });
  });

  // Test 3: Get Single Flight
  describe('GET /api/flights/:id', () => {
    it('should return a specific flight', async () => {
      const response = await request(app)
        .get('/api/flights/SQ001')
        .expect(200);
      
      expect(response.body.success).toBe(true);
      expect(response.body.data.flight_id).toBe('SQ001');
    });

    it('should return 404 for non-existent flight', async () => {
      const response = await request(app)
        .get('/api/flights/INVALID999')
        .expect(404);
      
      expect(response.body.success).toBe(false);
    });
  });

  // Test 4: Search Flights
  describe('GET /api/search', () => {
    it('should search flights by airline', async () => {
      const response = await request(app)
        .get('/api/search?airline=Singapore')
        .expect(200);
      
      expect(response.body.success).toBe(true);
      expect(response.body.data.length).toBeGreaterThan(0);
    });

    it('should return 400 if airline parameter is missing', async () => {
      const response = await request(app)
        .get('/api/search')
        .expect(400);
      
      expect(response.body.success).toBe(false);
    });
  });

  // Test 5: 404 Handler
  describe('GET /unknown-route', () => {
    it('should return 404 for invalid routes', async () => {
      const response = await request(app)
        .get('/this-does-not-exist')
        .expect(404);
      
      expect(response.body.success).toBe(false);
      expect(response.body.message).toContain('not found');
    });
  });
});
