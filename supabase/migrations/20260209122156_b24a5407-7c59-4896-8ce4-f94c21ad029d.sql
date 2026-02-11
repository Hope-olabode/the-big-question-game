
CREATE TABLE public.valentine_responses (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  answer TEXT NOT NULL DEFAULT 'yes',
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

ALTER TABLE public.valentine_responses ENABLE ROW LEVEL SECURITY;

-- Allow anyone to insert (no auth needed for this fun page)
CREATE POLICY "Anyone can submit a response"
  ON public.valentine_responses
  FOR INSERT
  WITH CHECK (true);

-- Allow anyone to read responses
CREATE POLICY "Anyone can read responses"
  ON public.valentine_responses
  FOR SELECT
  USING (true);
