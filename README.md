# SMMARIA Video Downloader — Frontend

Independent static frontend scaffold for the SMMARIA Video Downloader.

## Branding
The interface uses a dark navy background with purple gradients and cyan accents, consistent with the SMMARIA visual direction used in the project concept.

## Setup
1. Extract this folder.
2. Open `assets/j/config/config.js`.
3. Replace `https://YOUR-BACKEND-DOMAIN.example/api/v1` with the deployed backend API base URL.
4. Deploy the folder to your static host and connect your independently purchased domain.

## HTML loading rule
Every HTML page loads the same seven CSS files and imports JavaScript only through:
`<script type="module" src="assets/j/app.js"></script>`
Nested pages use the appropriate `../` prefix to resolve the same shared entry point.

## Expected backend endpoints
The starter frontend expects these API endpoints (adjust to match the final backend contract):
- `POST /auth/register`
- `POST /auth/login`
- `POST /downloads/resolve`
- `POST /downloads/create`
- `GET /users/me`
- `GET /users/me/activity`

Expected response for `POST /downloads/resolve`:
```json
{
  "title": "Example media",
  "platform": "TikTok",
  "mediaType": "video",
  "formats": [
    { "id": "mp4-standard", "format": "mp4", "label": "MP4 · Standard", "requiresAuth": false },
    { "id": "mp4-hd", "format": "mp4", "label": "MP4 · HD", "requiresAuth": true }
  ]
}
```

## Important implementation notes
- This is a frontend scaffold, not a complete working downloader until a compatible backend is deployed.
- The six-digit guest ID generated in the browser is provisional. Production must issue/check unique guest IDs on the backend and associate all guest activity with that ID.
- The backend must enforce account-only quality restrictions. Never rely on frontend checks as security.
- Firebase Realtime Database credentials and privileged access must remain on the backend.
- Add proper privacy, retention, copyright and takedown details before public launch.
- Download capability varies by source platform. Do not promise universal support or bypass private-content controls, DRM or platform access restrictions.
