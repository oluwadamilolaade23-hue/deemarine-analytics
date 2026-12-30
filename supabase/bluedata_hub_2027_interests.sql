-- Separate 2027 intake; no changes to the original application or Fellow tables.
BEGIN;
CREATE TABLE public.bluedata_hub_2027_interests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  application_reference text NOT NULL UNIQUE CHECK (application_reference ~ '^BDH-2027-[A-F0-9]{12}$'),
  full_name text NOT NULL CHECK (char_length(btrim(full_name)) BETWEEN 1 AND 120),
  email text NOT NULL CHECK (char_length(email) <= 254 AND email ~* '^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]+$'),
  country text NOT NULL CHECK (char_length(btrim(country)) BETWEEN 1 AND 100),
  role_description text NOT NULL CHECK (char_length(btrim(role_description)) BETWEEN 1 AND 180),
  track text NOT NULL CHECK (track IN ('Explorer','Analyst','Professional','Research','Industry')),
  preferred_lab text NOT NULL CHECK (preferred_lab IN ('Fleet Performance & Reliability','Energy & Decarbonization','Port & Supply Chain Intelligence','Other / future project lab')),
  availability text NOT NULL CHECK (availability IN ('Weekdays (North American time)','Weekdays (UK/European time)','Weekends','Flexible / discuss with team')),
  experience text NOT NULL CHECK (char_length(btrim(experience)) BETWEEN 1 AND 2000),
  portfolio_url text CHECK (portfolio_url IS NULL OR (char_length(portfolio_url) <= 500 AND portfolio_url ~* '^https?://')),
  motivation text NOT NULL CHECK (char_length(btrim(motivation)) BETWEEN 1 AND 2000),
  consent boolean NOT NULL CHECK (consent IS TRUE),
  submitted_at timestamptz NOT NULL DEFAULT now(),
  stage text NOT NULL DEFAULT 'Interest received' CHECK (stage IN ('Interest received','Assessment invited','Interview','Accepted','Waitlisted','Declined','Withdrawn')),
  practical_score integer CHECK (practical_score BETWEEN 0 AND 40),
  skills_score integer CHECK (skills_score BETWEEN 0 AND 25),
  motivation_score integer CHECK (motivation_score BETWEEN 0 AND 20),
  communication_score integer CHECK (communication_score BETWEEN 0 AND 15),
  review_notes text
);
ALTER TABLE public.bluedata_hub_2027_interests ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON TABLE public.bluedata_hub_2027_interests FROM PUBLIC, anon, authenticated;
GRANT INSERT (application_reference, full_name, email, country, role_description, track, preferred_lab, availability, experience, portfolio_url, motivation, consent) ON public.bluedata_hub_2027_interests TO anon, authenticated;
CREATE POLICY "2027 interest intake insert only"
ON public.bluedata_hub_2027_interests FOR INSERT TO anon, authenticated
WITH CHECK (consent IS TRUE AND stage = 'Interest received' AND practical_score IS NULL AND skills_score IS NULL AND motivation_score IS NULL AND communication_score IS NULL AND review_notes IS NULL);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.bluedata_hub_2027_interests TO service_role;
CREATE INDEX bluedata_2027_stage_submitted ON public.bluedata_hub_2027_interests(stage, submitted_at DESC);
COMMIT;
