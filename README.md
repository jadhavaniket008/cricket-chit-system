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

## Deployment to Heroku

### Prerequisites

1. Heroku account (sign up at https://www.heroku.com)
2. Heroku CLI installed (download from https://devcenter.heroku.com/articles/heroku-cli)
3. Git installed

### Deployment Steps

1. **Login to Heroku:**
   ```bash
   heroku login
   ```

2. **Create a new Heroku app:**
   ```bash
   heroku create your-app-name
   ```
   (Replace `your-app-name` with your desired app name, or leave it blank for a random name)

3. **Install dependencies:**
   ```bash
   npm install
   ```

4. **Commit your changes (if not already done):**
   ```bash
   git add .
   git commit -m "Prepare for Heroku deployment"
   ```

5. **Deploy to Heroku:**
   ```bash
   git push heroku main
   ```
   (Use `git push heroku master` if your default branch is `master`)

6. **Open your app:**
   ```bash
   heroku open
   ```

### Troubleshooting

- If you encounter build errors, check the logs:
  ```bash
  heroku logs --tail
  ```

- To view your app's information:
  ```bash
  heroku info
  ```

- To restart your app:
  ```bash
  heroku restart
  ```

## License

Designed for ATPL – Airoli Tower Premier League

