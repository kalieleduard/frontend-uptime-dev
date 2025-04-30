# Frontend Uptime

Frontend web application for monitoring and managing vehicle maintenance using React, TypeScript, and OAuth authentication.

## Features

- OAuth authentication with silent refresh
- Real-time chat messaging system
- File upload and preview for maintenance inspections
- Maintenance monitoring dashboard for fleet managers and dealership consultants
- Multi-language support (pt-BR default)

## Tech Stack

- React
- TypeScript
- Vite
- Tailwind CSS
- OIDC Client (OAuth authentication)
- Rio Cloud UI Components

## Prerequisites

- Node.js >= 16
- npm or bun package manager
- Git

## Installation

1. Clone the repository:
    ```sh
    git clone <repository-url>
    cd frontend-uptime
    ```

2. Install dependencies:
    ```sh
    npm install
    ```

3. Configure environment variables by copying the example file:
    ```sh
    cp .env.example .env
    ```

4. Update the following variables in `.env`:
    - `AUTHORITY` - OAuth authority URL
    - `CLIENT_ID` - OAuth client ID
    - `REDIRECT_URI` - OAuth redirect URI

## Development

Start the development server:
```sh
npm run dev
```

## Building for Production

Build the application:
```sh
npm run build
```

## Testing

Run tests:
```sh
npm run test
```

## Project Structure

```
src/
  ├── api/              # API integration services
  ├── components/       # Reusable UI components  
  ├── configuration/    # App configuration and setup
  ├── features/         # Feature-specific components
  ├── hooks/            # Custom React hooks
  ├── models/           # TypeScript interfaces/types
  ├── pages/            # Page components
  └── utils/            # Utility functions
```

## License

See [`LICENSE`](./LICENSE) file for details.