# VidKing Movie Platform

A personal movie streaming platform built with React, TypeScript, and VidKing API. Stream unlimited movies and TV shows locally using Docker.

## Features

- 🎬 Browse trending, popular, and top-rated movies
- 🔍 Search functionality for movies
- 🎥 Integrated video player with VidKing streaming
- 📱 Responsive design for all devices
- 🐳 Easy Docker deployment
- 🎨 Modern, Netflix-like UI

## Tech Stack

- **Frontend**: React 18 + TypeScript
- **Build Tool**: Vite
- **Styling**: CSS3 with CSS Variables
- **Routing**: React Router v6
- **API**: VidKing + TMDb (for metadata)
- **Containerization**: Docker & Docker Compose

## Prerequisites

- Node.js 18+ (for local development)
- Docker & Docker Compose (for containerized deployment)
- TMDb API Key (free from https://www.themoviedb.org/settings/api)

## Getting Started

### 1. Clone the Repository

```bash
git clone <your-repo-url>
cd Ctest
```

### 2. Configure Environment Variables

Create a `.env` file in the root directory:

```bash
cp .env.example .env
```

Edit `.env` and add your API keys:

```env
# VidKing API Configuration
VITE_API_BASE_URL=https://www.vidking.net/api
VITE_API_KEY=your_vidking_api_key_here

# TMDb API for movie metadata
VITE_TMDB_API_KEY=your_tmdb_api_key_here
VITE_TMDB_BASE_URL=https://api.themoviedb.org/3
```

### 3. Get TMDb API Key

1. Create a free account at https://www.themoviedb.org/
2. Go to Settings → API
3. Request an API key (Developer)
4. Copy the API Key (v3 auth) to your `.env` file

## Running the Application

### Option 1: Docker (Production Build - Recommended)

Build and run the production version:

```bash
docker-compose up -d
```

Access the app at: http://localhost:3000

To stop:

```bash
docker-compose down
```

### Option 2: Docker (Development Mode)

Run with hot-reload for development:

```bash
docker-compose --profile dev up movie-platform-dev
```

### Option 3: Local Development (Without Docker)

Install dependencies:

```bash
npm install
```

Run development server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

Preview production build:

```bash
npm run preview
```

## Project Structure

```
Ctest/
├── src/
│   ├── components/        # React components
│   │   ├── Header.tsx
│   │   ├── MovieCard.tsx
│   │   ├── MovieGrid.tsx
│   │   └── VideoPlayer.tsx
│   ├── pages/            # Page components
│   │   ├── Home.tsx
│   │   ├── MovieDetails.tsx
│   │   └── Search.tsx
│   ├── services/         # API services
│   │   └── api.ts
│   ├── App.tsx           # Main app component
│   ├── main.tsx          # Entry point
│   └── index.css         # Global styles
├── docker-compose.yml    # Docker Compose config
├── Dockerfile            # Production Dockerfile
├── nginx.conf            # Nginx configuration
└── vite.config.ts        # Vite configuration
```

## API Integration

### VidKing API

The platform uses VidKing for streaming video content. The embed URLs are constructed as:

- **Movies**: `https://www.vidking.net/api/embed/movie/{tmdb_id}`
- **TV Shows**: `https://www.vidking.net/api/embed/tv/{tmdb_id}/{season}/{episode}`

### TMDb API

TMDb is used for movie metadata including:
- Movie posters and backdrops
- Titles, descriptions, and ratings
- Genre information
- Release dates and runtime

## Customization

### Changing the Theme

Edit CSS variables in `src/index.css`:

```css
:root {
  --primary-color: #e50914;     /* Main accent color */
  --secondary-color: #141414;   /* Header background */
  --background: #000000;        /* Page background */
  --card-background: #1a1a1a;   /* Card background */
}
```

### Modifying the API Endpoint

If VidKing provides different endpoints, update `src/services/api.ts`:

```typescript
export const getStreamingUrl = (tmdbId: number, type: 'movie' | 'tv', season?: number, episode?: number) => {
  // Customize the URL structure here
  if (type === 'movie') {
    return `${VIDKING_BASE_URL}/embed/movie/${tmdbId}`
  } else {
    return `${VIDKING_BASE_URL}/embed/tv/${tmdbId}/${season}/${episode}`
  }
}
```

## Docker Commands

### Build the image:
```bash
docker-compose build
```

### View logs:
```bash
docker-compose logs -f
```

### Restart container:
```bash
docker-compose restart
```

### Remove everything:
```bash
docker-compose down -v
```

## Troubleshooting

### Movies not loading?
- Check your `.env` file has valid TMDb API key
- Ensure the API key has proper permissions
- Check browser console for errors

### Video not playing?
- Verify VidKing API endpoint is correct
- Check browser console for iframe errors
- Ensure VidKing service is accessible

### Docker container won't start?
- Check if port 3000 is already in use
- Run `docker-compose logs` to see errors
- Ensure Docker daemon is running

## License

This project is for personal use only. Ensure you comply with VidKing's terms of service and TMDb's API terms of use.

## Acknowledgments

- [VidKing](https://www.vidking.net/) - Video streaming API
- [TMDb](https://www.themoviedb.org/) - Movie metadata API
- [React](https://react.dev/) - UI framework
- [Vite](https://vitejs.dev/) - Build tool

---

**Note**: This platform is intended for personal use only. Make sure you have the proper rights and permissions to stream content.
