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

    test('POST /api/events - add new event sends POST with JSON body', async () => {
        const user = userEvent.setup();

        // 1) initial GET
        mockFetchJsonOnce([]);
        // 2) POST response (created event)
        mockFetchJsonOnce([{ id: 1, name: "Event 1", event_date: "2026-02-20" }]);

        render(<ListEvents />);

        await waitFor(() => expect(globalThis.fetch).toHaveBeenCalledTimes(1));

        await user.click(screen.getByRole("button", { name: /Add New Event/i }));
        await user.type(screen.getByLabelText(/event name/i), "Event 1");
        await user.type(screen.getByLabelText(/date/i), "2026-02-20");

        await user.click(screen.getByRole("button", { name: /save/i }));

        await waitFor(() => expect(globalThis.fetch).toHaveBeenCalledTimes(2));

        const [url, options] = globalThis.fetch.mock.calls[1];
        expect(url).toContain("/api/events");
        expect(options.method).toBe("POST");
        expect(options.headers).toEqual(expect.objectContaining({ "Content-Type": "application/json" }));

        const body = JSON.parse(options.body);
        expect(body.name).toBe("Event 1");
        expect(String(body.event_date)).toContain("2026-02-20");
    })

    test('PUT /api/events/:id', async () => {
        const user = userEvent.setup();

        // 1) initial GET with one event
        mockFetchJsonOnce([{ id: 1, name: "Old", event_date: "2026-02-20" }]);

        // 2) PUT response
        mockFetchJsonOnce([{ id: 1, name: "New", event_date: "2026-02-20" }]);

        render(<ListEvents />);

        expect(await screen.findByText("Old")).toBeInTheDocument();

        await user.click(screen.getByRole("button", { name: /✏️/i }));

        const nameInput = screen.getByLabelText(/event name/i);
        await user.clear(nameInput);
        await user.type(nameInput, "New");

        await user.click(screen.getByRole("button", { name: /save/i }));

        await waitFor(() => expect(globalThis.fetch).toHaveBeenCalledTimes(2));

        const [url, options] = globalThis.fetch.mock.calls[1];
        expect(url).toContain("/api/events/1");
        expect(options.method).toBe("PUT");

        const body = JSON.parse(options.body);
        expect(body.name).toBe("New");

        await waitFor(() => {
            expect(screen.queryByText("New")).toBeInTheDocument();
        });
    })

    test('DELETE /api/events/:id', async () => {
        const user = userEvent.setup();

        // 1) initial GET with one event
        mockFetchJsonOnce([{ id: 1, name: "Delete Me", event_date: "2026-02-20" }]);

        // 2) Delete response
        mockFetchJsonOnce([{ id: 1, name: "Delete Me", event_date: "2026-02-20" }]);

        // Mock confirm on pop up windown
        const confirmSpy = vi.spyOn(window, 'confirm').mockImplementation(() => true);

        render(<ListEvents />);

        expect(await screen.findByText("Delete Me")).toBeInTheDocument();

        await user.click(screen.getByRole("button", { name: /🗑️/i }));

        expect(confirmSpy).toHaveBeenCalledWith("Are you sure you want to delete this event?");

        await waitFor(() => expect(globalThis.fetch).toHaveBeenCalledTimes(2));

        const  [url, options]  = globalThis.fetch.mock.calls[1];
        expect(url).toContain("/api/events/1");
        expect(options.method).toBe("DELETE");

        await waitFor(() => {
            expect(screen.queryByText("Delete Me")).not.toBeInTheDocument();
        });
    })

    test('PUT /api/events/:id/fav', async () => {
        const user = userEvent.setup();

        // 1) initial GET with one event
        mockFetchJsonOnce([{ id: 1, name: "Fav Me", event_date: "2026-02-20", is_favorite: false }]);

        // 2) PUT response
        mockFetchJsonOnce([{ id: 1, name: "Fav Me", event_date: "2026-02-20", is_favorite: true }]);

        render(<ListEvents />);

        expect(await screen.findByText("Fav Me")).toBeInTheDocument();

        const favButton = screen.getByRole("button", { name: /🤍|❤️/i }); 
        expect(favButton).toHaveTextContent("🤍");
        await user.click(favButton);

        await waitFor(() => expect(globalThis.fetch).toHaveBeenCalledTimes(2));

        const  [url, options]  = globalThis.fetch.mock.calls[1];
        expect(url).toContain("/api/events/1");
        expect(options.method).toBe("PUT");

        await waitFor(() => {
            expect(favButton).toHaveTextContent("❤️");
        });
    })

    test('GET /api/events/search', async () => {
        const user = userEvent.setup();

        // 1) initial GET with one event
        mockFetchJsonOnce([]);

        // 2) Search response
        mockFetchJsonOnce([{ id: 1, name: "Eventonica", event_date: "2026-02-20" }]);

        render(<ListEvents />);

        await waitFor(() => expect(globalThis.fetch).toHaveBeenCalledTimes(1));

        const nameInput = screen.getByPlaceholderText(/name/i);

        await user.type(nameInput, "Eventonica");
        await user.click(screen.getByRole("button", { name: /search/i }));

        await waitFor(() => expect(globalThis.fetch).toHaveBeenCalledTimes(2));

        const  [url, options]  = globalThis.fetch.mock.calls[1];
        expect(url).toContain("/api/events/search");
        expect(url).toMatch(/name=Eventonica/i);

        expect(await screen.findByText("Eventonica")).toBeInTheDocument();
    })
})