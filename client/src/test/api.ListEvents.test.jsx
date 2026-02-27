import React from "react";
import { render, screen, cleanup } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { act } from "react-dom/test-utils";
import { waitFor } from "@testing-library/react";
import ListEvents from '../components/ListEvents';
import { describe } from "vitest";
import { vi } from "vitest";

afterEach(() => {
  cleanup();
  vi.clearAllMocks();
});

beforeAll(() => {
  vi.spyOn(global, "fetch");
});

afterAll(() => {
  vi.restoreAllMocks();
});

function mockFetchJsonOnce(data, { ok = true, status = 200 } = {}) {
  global.fetch.mockImplementationOnce(() =>
    Promise.resolve({
      ok,
      status,
      json: () => Promise.resolve(data),
    })
  );
}

describe('API Integration testing', () => {
    test('GET /api/events - loads events and renders them', async () => {
        mockFetchJsonOnce([
            { id: 1, name: "Event 1", event_date: "2026-02-20" },
            { id: 2, name: "Event 2", event_date: "2026-02-25" },
        ]);

        render(<ListEvents />);

        await waitFor(() => expect(global.fetch).toHaveBeenCalled());

        expect(global.fetch).toHaveBeenCalledWith(
            expect.stringContaining("/api/events")
        );
        expect(await screen.findByText("Event 1")).toBeInTheDocument();
        expect(await screen.findByText("Event 2")).toBeInTheDocument();
    })
})