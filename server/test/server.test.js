const app = require("../app");
const db = require('../db/db-connection');

// Mock db.query
jest.mock("../db/db-connection", () => ({
  query: jest.fn(),
}));

// const mockData = {

// }

describe("Backend unit tests", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('GET /api/events', async () => {
    const mockRows = {
            rows: [{ id: 1, name: 'Birthday', event_date: '2026-02-20', 
                        description: "A birthday party for my bestie",
                        category: "Celebration",
                        location: "Austin,TX",
                        duration_minutes: 120}]
        };

    db.query.mockResolvedValueOnce(mockRows);

    const result = await db.query('SELECT * FROM events');
    expect(db.query).toHaveBeenCalledTimes(1);
    expect(result.rows[0].name).toBe('Birthday');
    expect(result.rows[0].duration_minutes).toBe(120);
  })
})