# ATPL 2025 Auction Chit System

A React-based cricket auction chit system for ATPL (Airoli Tower Premier League).

## Features

- **Admin Tab**: Input players for 5 categories (Young, Rising, Elite, Pro, Rookie)
- **Auction Tab**: Random player draw system with team assignment
- **Team Management**: 5 teams (Royals, Super Kings, Knight Riders, Titans, Challengers)
- **Tracking**: Real-time statistics and team-wise player lists
- **Reset Functionality**: Clear auction state when needed

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to the URL shown in the terminal (usually `http://localhost:5173`)

### Building for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## Usage

1. **Admin Tab**:
   - Enter player names in the text areas (one per line) for each category
   - Click "Load Players" to initialize the auction

2. **Auction Tab**:
   - Select a category using the radio buttons
   - Click "Draw Next Player" to randomly select a player
   - Select a team from the dropdown
   - Click "Player Taken" to assign the player, or "Pass / Unsold" to skip
   - View statistics and taken players in the right panel

## Technologies Used

- React 18
- Vite
- Express (for production server)
- Cred Club NeoPop CSS (via CDN)

## Deployment to Vercel

### Quick Deploy (Recommended)

1. **Push your code to GitHub/GitLab/Bitbucket**

2. **Go to [Vercel](https://vercel.com)** and sign up/login

3. **Click "Add New Project"** and import your repository

4. **Vercel auto-detects Vite** - just click "Deploy"!

Your app will be live in seconds at `https://your-app-name.vercel.app`

### Deploy via CLI

1. **Install Vercel CLI:**
   ```bash
   npm install -g vercel
   ```

2. **Login:**
   ```bash
   vercel login
   ```

3. **Deploy:**
   ```bash
   vercel
   ```

4. **Deploy to production:**
   ```bash
   vercel --prod
   ```

### Features

- ✅ Automatic deployments from Git
- ✅ Preview deployments for every commit
- ✅ Global CDN for fast loading
- ✅ Zero configuration needed
- ✅ Free tier available

See `DEPLOYMENT.md` for detailed instructions.

## License

Designed for ATPL – Airoli Tower Premier League

