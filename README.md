# Local Intel

Local business intelligence and lead workflow prototype.

## Google Places setup

1. Create a Google Cloud project.
2. Enable Places API (New).
3. Create an API key with suitable restrictions.
4. Copy `.env.example` to `.env`.
5. Add your key:

```bash
GOOGLE_PLACES_API_KEY=your_key_here
API_PORT=8787
```

6. Start the app:

```bash
npm run dev -- --port 5180
```

The browser calls `/api/google-places/search`, and the local backend proxy calls Google. The key is never sent to the frontend.
