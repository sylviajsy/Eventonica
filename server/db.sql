--
-- PostgreSQL database dump
--

\restrict drxCB3e6Z4k0aAjMjK0nXiTTshx2Z8pKfutWsaR0H7wGViYSi172yXVa7T6fGSq

-- Dumped from database version 14.19 (Homebrew)
-- Dumped by pg_dump version 14.19 (Homebrew)

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

SET default_tablespace = '';

SET default_table_access_method = heap;

--
-- Name: events; Type: TABLE; Schema: public; Owner: techtonica
--

CREATE TABLE public.events (
    id integer NOT NULL,
    name text NOT NULL,
    category text,
    event_date date NOT NULL,
    location text,
    description text,
    is_favorite boolean DEFAULT false NOT NULL,
    created_at timestamp with time zone DEFAULT now() NOT NULL
);


ALTER TABLE public.events OWNER TO techtonica;

--
-- Name: events_id_seq; Type: SEQUENCE; Schema: public; Owner: techtonica
--

CREATE SEQUENCE public.events_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER TABLE public.events_id_seq OWNER TO techtonica;

--
-- Name: events_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: techtonica
--

ALTER SEQUENCE public.events_id_seq OWNED BY public.events.id;


--
-- Name: events id; Type: DEFAULT; Schema: public; Owner: techtonica
--

ALTER TABLE ONLY public.events ALTER COLUMN id SET DEFAULT nextval('public.events_id_seq'::regclass);


--
-- Data for Name: events; Type: TABLE DATA; Schema: public; Owner: techtonica
--

COPY public.events (id, name, category, event_date, location, description, is_favorite, created_at) FROM stdin;
1	Birthday	Celebration	2026-02-20	Austin,TX	A birthday party for my bestie	f	2026-02-17 20:37:03.017481-06
\.


--
-- Name: events_id_seq; Type: SEQUENCE SET; Schema: public; Owner: techtonica
--

SELECT pg_catalog.setval('public.events_id_seq', 1, true);


--
-- Name: events events_pkey; Type: CONSTRAINT; Schema: public; Owner: techtonica
--

ALTER TABLE ONLY public.events
    ADD CONSTRAINT events_pkey PRIMARY KEY (id);


--
-- PostgreSQL database dump complete
--

\unrestrict drxCB3e6Z4k0aAjMjK0nXiTTshx2Z8pKfutWsaR0H7wGViYSi172yXVa7T6fGSq

