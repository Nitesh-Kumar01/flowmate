# Commute Learn App

## Overview
The Commute Learn App is a web application designed to enhance the learning experience during commutes. It provides features such as a content library, todo list management, community chat, and an AI chatbot to assist users in their learning journey.

## Project Structure
The project is divided into two main parts: the client and the server.

### Client
The client is built using React and contains the following structure:

- **public/index.html**: The main HTML file that serves as the entry point for the React application.
- **src/assets/**: Directory for static assets such as images and fonts.
- **src/components/**: Contains reusable UI components.
  - **AudioPlayer.jsx**: Component for audio playback functionality.
  - **CommunityBackground.jsx**: Component that displays the community background.
  - **LeaderboardModal.jsx**: Modal component for displaying the leaderboard.
  - **common/**: Contains common UI components.
    - **Button.jsx**: Button component.
    - **Input.jsx**: Input component.
- **src/pages/**: Contains the main screens or tabs of the application.
  - **OnboardingScreen.jsx**: Component for the onboarding process.
  - **HomeDashboard.jsx**: Component for the home dashboard.
  - **ContentLibrary.jsx**: Component for displaying the content library.
  - **TodoList.jsx**: Component for managing the todo list.
  - **CommunityChat.jsx**: Component for the community chat feature.
  - **AIChatbot.jsx**: Component for the AI chatbot feature.
- **src/App.jsx**: Handles routing and the main layout of the application.
- **src/index.css**: Global CSS styles for the application.
- **src/main.jsx**: Entry point for the React application, rendering the App component.
- **package.json**: Configuration for the client-side application, including dependencies and scripts.
- **tailwind.config.js**: Configuration for Tailwind CSS.

### Server
The server is built using Node.js and contains the following structure:

- **config/db.js**: Logic for connecting to the MongoDB database.
- **controllers/**: Contains controller files for handling business logic.
  - **authController.js**: Logic for user login and registration.
  - **userController.js**: Logic for managing user profiles, goals, and points.
  - **todoController.js**: Logic for creating, updating, and deleting todos.
- **middleware/authMiddleware.js**: Middleware for protecting routes by verifying user tokens.
- **models/**: Contains the data schema models.
  - **User.js**: Defines the user data schema.
  - **Todo.js**: Defines the todo data schema.
  - **Community.js**: Defines the community data schema.
- **routes/**: Contains the route definitions.
  - **authRoutes.js**: Defines routes related to authentication (e.g., /api/auth/register).
  - **userRoutes.js**: Defines routes related to user profiles (e.g., /api/users/profile).
  - **todoRoutes.js**: Defines routes related to todos (e.g., /api/todos/).
- **.env**: Stores secret keys and the database URI.
- **server.js**: Main entry point for the server application.
- **package.json**: Configuration for the server-side application, including dependencies and scripts.

## Getting Started
To get started with the Commute Learn App, follow these steps:

1. Clone the repository.
2. Navigate to the `client` directory and install dependencies:
   ```
   cd client
   npm install
   ```
3. Navigate to the `server` directory and install dependencies:
   ```
   cd server
   npm install
   ```
4. Set up your environment variables in the `.env` file in the server directory.
5. Start the server:
   ```
   cd server
   node server.js
   ```
6. Start the client:
   ```
   cd client
   npm start
   ```

## Contributing
Contributions are welcome! Please open an issue or submit a pull request for any enhancements or bug fixes.

## License
This project is licensed under the MIT License.