const app = require("../app");
const db = require('../db/db-connection');

// Mock db.query
jest.mock("../db/db-connection", () => ({
  query: jest.fn(),
}));

function mockRes() {
  const res = {};
  res.status = jest.fn().mockReturnValue(res);
  res.json = jest.fn().mockReturnValue(res);
  res.send = jest.fn().mockReturnValue(res);
  return res;
}

function mockReq({ params = {}, body = {}, query = {} } = {}) {
  return { params, body, query };
}

function getHandler(app, method, path) {
  const layer = app._router.stack.find(
    (l) => l.route && l.route.path === path && l.route.methods[method]
  );
  return layer.route.stack[0].handle;
}

const mockDBResult = {
        rows: [
            { id: 1, name: "Event 1", event_date: "2026-02-20" }
        ]
    }

describe("Backend unit tests", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('GET /api/events - return all rows', async () => {

    db.query.mockResolvedValueOnce({
        rows: [
        { id: 1, name: "Event 1", event_date: "2026-02-20" },
        { id: 2, name: "Event 2", event_date: "2026-02-25" },
        ],
    });

    const handler = getHandler(app, "get", "/api/events");
    const req = {};
    const res = mockRes();

    await handler(req, res);
    expect(db.query).toHaveBeenCalledWith(expect.stringContaining("ORDER BY event_date ASC"));
    expect(res.json).toHaveBeenCalledWith([
        { id: 1, name: "Event 1", event_date: "2026-02-20" },
        { id: 2, name: "Event 2", event_date: "2026-02-25" },
    ]);
  })

  test('POST /api/events - clean date, defaults favorite, casts duration', async () => {
    db.query.mockResolvedValueOnce({rows: [{ id: 1, name: "Event 1", is_favorite: false }]});

    const handler = getHandler(app, "post", "/api/events");
    const res = mockRes();
    const req = mockReq({
      body: {
        name: "Event 1",
        category: "",
        event_date: "2026-02-24T12:00:00.000Z",
        location: "",
        description: "",
        duration_minutes: "90",
        // is_favorite missing
      },
    });

    await handler(req, res);

    const [sql, values] = db.query.mock.calls[0];
    expect(sql).toMatch(/INSERT INTO events/i);
    expect(values[2]).toBe("2026-02-24");
    expect(values[5]).toBe(90);
    expect(values[6]).toBe(false);

    expect(res.json).toHaveBeenCalledWith({ id: 1, name: "Event 1", is_favorite: false });
  })

  test('DELETE /api/events/:id -> returns deleted row', async() => {
    db.query.mockResolvedValueOnce(mockDBResult);

    const handler = getHandler(app, "delete", "/api/events/:id");
    const res = mockRes();
    const req = mockReq({params: { id: "1" }});

    await handler(req, res);
    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.json).toHaveBeenCalledWith({ id: 1, name: "Event 1", event_date: "2026-02-20" });
  })

  test('PUT /api/events/:id -> updates an event', async() => {
    db.query.mockResolvedValueOnce({ rows: [{ id: 1, name: "Updated Name" }]});

    const handler = getHandler(app, "put", "/api/events/:id");
    const res = mockRes();
    const req = mockReq({
        params: { id: "1" },
        body: {
            name: "Updated Name",
            category: "Fun",
            event_date: "2026-02-20T00:00:00.000Z",
            location: "Austin",
            description: "desc",
            duration_minutes: 60,
            is_favorite: true,
        },
    });

    await handler(req, res);
    const [sql, values] = db.query.mock.calls[0];
    expect(sql).toMatch(/UPDATE events/i);
    expect(values[2]).toBe("2026-02-20");
    expect(values[7]).toBe("1");

    expect(res.send).toHaveBeenCalledWith({ id: 1, name: "Updated Name" });
  })

  test('GET /api/events/search', async() => {
    db.query.mockResolvedValueOnce({ rows: [{ id: 1, name: 'Techtonica Workshop' }] });

    const handler = getHandler(app, "get", "/api/events/search");
    const res = mockRes();
    const req = {
        query: { name: "Tech", category: "Edu" }
    };

    await handler(req, res);

    const [sql, values] = db.query.mock.calls[0];

    expect(sql).toMatch(/WHERE name ILIKE \$1 AND category ILIKE \$2/i);
    expect(sql).toMatch(/ORDER BY event_date/i);

    expect(values).toHaveLength(2);
    expect(values[0]).toBe("%Tech%");
    expect(values[1]).toBe("%Edu%");
    
    expect(res.json).toHaveBeenCalledWith([{ id: 1, name: 'Techtonica Workshop' }]);
  })
})