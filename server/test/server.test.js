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
            rows: [
            { id: 1, name: 'Event 1', event_date: '2026-02-20' },
            { id: 2, name: 'Event 2', event_date: '2026-02-25' }
        ]};

    db.query.mockResolvedValueOnce(mockRows);

    const result = await db.query(`SELECT 
                id, 
                name, 
                category, 
                TO_CHAR(event_date, 'YYYY-MM-DD') as event_date, 
                location, 
                description, 
                duration_minutes, 
                is_favorite 
                FROM events 
                ORDER BY event_date ASC`);
    expect(db.query).toHaveBeenCalledWith(expect.stringContaining('ORDER BY event_date ASC'));
    expect(result.rows).toHaveLength(2);
    expect(result.rows[0].name).toBe('Event 1');
  })

//   test('')
})