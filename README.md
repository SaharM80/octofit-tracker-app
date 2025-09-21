# Octofit Tracker

Octofit Tracker is a modern fitness and activity tracking web application. It allows users to log activities, join teams, compete on leaderboards, and manage workouts—all with a sleek, professional UI and a sporty robot mascot.

## Features

- **User Authentication & Profiles:** Register, log in, and manage your fitness profile.
- **Activity Logging:** Track workouts, runs, and other fitness activities.
- **Team Creation & Management:** Create or join teams to compete with friends or colleagues.
- **Leaderboard:** See how you and your team stack up against others.
- **Workout Suggestions:** Personalized workout recommendations (coming soon).
- **Modern UI:** Built with React, Bootstrap, and a custom color palette for a clean, sporty look.
- **REST API Backend:** Django + MongoDB backend with full CRUD support for users, teams, activities, workouts, and leaderboard data.

## Tech Stack

- **Frontend:** React, Bootstrap, React Router
- **Backend:** Django, Django REST Framework, Djongo (MongoDB)
- **Database:** MongoDB

## Project Structure

```
octofit-tracker/
├── backend/
│   ├── venv/
│   └── octofit_tracker/
└── frontend/
```

## Getting Started

### Backend

1. **Create and activate the virtual environment:**
   ```bash
   python3 -m venv octofit-tracker/backend/venv
   source octofit-tracker/backend/venv/bin/activate
   ```

2. **Install requirements:**
   ```bash
   pip install -r octofit-tracker/backend/requirements.txt
   ```

3. **Run migrations and start the server:**
   ```bash
   python octofit-tracker/backend/manage.py migrate
   python octofit-tracker/backend/manage.py runserver 0.0.0.0:8000
   ```

### Frontend

1. **Install dependencies:**
   ```bash
   npm install --prefix octofit-tracker/frontend
   ```

2. **Start the React app:**
   ```bash
   npm start --prefix octofit-tracker/frontend
   ```

3. **Access the app:**  
   Open [http://localhost:3000](http://localhost:3000) or your Codespace URL.

## Customization

- **Logo:** The app uses a sporty robot mascot logo (`docs/octofitapp-small.png`). To update, replace the logo file in `frontend/src/assets/` and `frontend/public/`.
- **Color Palette:** The UI uses a custom palette for a modern, sporty look.

## Contributing

Pull requests are welcome! For major changes, please open an issue first to discuss what you would like to change.

---

