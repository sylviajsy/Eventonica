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
  return res;
}

function getHandler(app, method, path) {
  const layer = app._router.stack.find(
    (l) => l.route && l.route.path === path && l.route.methods[method]
  );
  return layer.route.stack[0].handle;
}

describe("Backend unit tests", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('GET /api/events', async () => {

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

//   test('POST /api/events', async () => {
    
//   })
})