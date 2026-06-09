# Skill: seed

Populate localStorage with realistic sample feedback entries for development and testing.

## What to do

Generate a self-contained JavaScript snippet (no dependencies) that:

1. Builds an array of at least 10 varied `feedbackEntries` objects. Each entry must have:
   - `id` — unique string (e.g. `Date.now().toString()` offset by index)
   - `name` — mix of Vietnamese names and empty strings (anonymous)
   - `location` — one of: `"District 1"`, `"District 3"`, `"Thao Dien"`
   - `rating` — integer 1–5; include a spread across all values
   - `comment` — realistic Vietnamese or English comment text
   - `timestamp` — ISO 8601 string; spread across the last 30 days

2. Merges with any existing entries already in `localStorage.getItem('feedbackEntries')` (prepend new entries, keep old ones).

3. Writes the result back with `localStorage.setItem('feedbackEntries', JSON.stringify(...))`.

4. Logs `"Seeded X entries."` to the console.

Then tell the user to:
- Open `submit.html` or `admin.html` in their browser
- Open DevTools → Console
- Paste and run the snippet

Do NOT write a file or start a server. Just produce the snippet and the paste instructions.
