# Quick Setup Guide

Follow these steps to get your movie platform up and running quickly.

## Step 1: Get TMDb API Key

1. Visit https://www.themoviedb.org/
2. Sign up for a free account
3. Go to your account settings
4. Navigate to the API section
5. Request an API key (choose "Developer")
6. Accept the terms and conditions
7. Copy your API Key (v3 auth)

## Step 2: Configure Environment

Open the `.env` file in the project root and add your TMDb API key:

```env
VITE_TMDB_API_KEY=paste_your_key_here
```

## Step 3: Run with Docker

Make sure Docker is installed and running, then:

```bash
docker-compose up -d
```

Wait for the build to complete, then open your browser to:

```
http://localhost:3000
```

## Step 4: Test the Platform

1. The home page should show trending and popular movies
2. Try searching for a movie
3. Click on a movie to see details
4. Click "Play Now" to watch

## VidKing Configuration (Optional)

If you have a VidKing API key, add it to `.env`:

```env
VITE_API_BASE_URL=https://www.vidking.net/api
VITE_API_KEY=your_vidking_key
```

Check VidKing's documentation at https://www.vidking.net/#documentation for:
- API endpoint structure
- Authentication requirements
- Available streaming options
- Rate limits and usage guidelines

## Common Issues

**Movies showing "No API key":**
- Make sure you added your TMDb API key to `.env`
- Restart the Docker container: `docker-compose restart`

**Videos not playing:**
- Check VidKing API configuration
- Verify the embed URL structure in `src/services/api.ts`
- Check browser console for errors

**Port 3000 already in use:**
- Stop other services using port 3000
- Or change the port in `docker-compose.yml`:
  ```yaml
  ports:
    - "8080:80"  # Use port 8080 instead
  ```

## Development Mode

For development with hot-reload:

```bash
docker-compose --profile dev up movie-platform-dev
```

Or without Docker:

```bash
npm install
npm run dev
```

## Next Steps

- Customize the theme colors in `src/index.css`
- Add more movie categories
- Implement user favorites
- Add TV show support
- Configure VidKing API for better streaming

Enjoy your personal movie platform!
