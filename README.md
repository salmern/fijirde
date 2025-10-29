## 🏴‍☠️ The Great Reddit Heist

**The Great Reddit Heist** is an immersive, collaborative multiplayer game where Reddit users band together to plan and execute elaborate heists in real-time. Built on Reddit's Devvit platform, this game transforms ordinary Reddit posts into interactive criminal masterpieces where every player has a crucial role to play.

### What This Game Is

The Great Reddit Heist is a **social strategy game** that combines:

- **Collaborative Planning**: Multiple Reddit users work together as a criminal crew
- **Democratic Decision Making**: Community votes determine which targets to hit
- **Role-Based Gameplay**: Each player takes on a specialized heist role with unique responsibilities
- **Real-Time Execution**: AI-generated events create dynamic, unpredictable heist scenarios
- **Persistent Multiplayer**: Games continue across sessions with all players' progress saved

Players progress through four distinct phases: **Planning** (target selection and crew assembly), **Voting** (democratic target confirmation), **Execution** (real-time heist with AI events), and **Results** (outcome analysis and crew performance review).

The game creates a cinematic heist experience where players vote on targets ranging from convenience stores to maximum-security facilities, claim specialized roles like Mastermind or Hacker, and watch as AI generates real-time complications, successes, and plot twists that unfold based on their crew composition and chosen target.

### What Makes This Game Innovative

🎭 **AI-Driven Narrative**: Unlike static games, every heist is unique thanks to AI-generated complications, plot twists, and dynamic events that respond to your crew composition and target choice. The AI creates contextual events like "The hacker's laptop overheats during a critical security bypass" or "The lookout spots an unexpected security patrol."

🤝 **True Collaboration**: This isn't just multiplayer - it's **co-operative multiplayer** where success depends entirely on having the right mix of specialized roles and community coordination. Each of the 6 roles (Mastermind, Hacker, Distraction, Getaway Driver, Inside Person, Lookout) influences the types of events generated.

📱 **Native Reddit Integration**: Built specifically for Reddit's ecosystem, the game leverages Reddit's social features, user authentication, and mobile-first design philosophy. Players use their actual Reddit usernames and the game appears directly in Reddit posts.

⚡ **Real-Time Social Gaming**: Players can join ongoing heists, watch events unfold live, and participate in a shared criminal narrative that updates every 3 seconds. The live event feed creates tension as successes, failures, and complications stream in real-time.

🎯 **Democratic Gameplay**: Every major decision (target selection, timing) is made through community voting, making each heist a true reflection of the group's collective strategy. Players vote on targets and must reach consensus before proceeding.

🎨 **Cinematic Presentation**: The game features a dark, heist-movie aesthetic with dramatic gradients, thematic emojis, and immersive UI that makes players feel like they're part of an actual criminal crew planning the perfect score.

### Technology Stack

- [Devvit](https://developers.reddit.com/): Reddit's developer platform for immersive games
- [React](https://react.dev/): Frontend UI framework
- [Express](https://expressjs.com/): Backend API server
- [Redis](https://redis.io/): Game state persistence via Devvit
- [Tailwind CSS](https://tailwindcss.com/): Responsive styling
- [TypeScript](https://www.typescriptlang.org/): Type-safe development

## How to Play

### Step-by-Step Instructions

#### 1. **Join the Game** 🎮

- Find a "Great Reddit Heist" post in a subreddit
- Click the **"Launch App"** button to open the game in full-screen mode
- You'll see the game's cinematic interface with dark heist-movie styling featuring red gradients and dramatic black backgrounds
- The header shows your Reddit username and current game phase, with the iconic 🏴‍☠️ pirate flag

#### 2. **Planning Phase** 🎯

**Choose Your Target:**

- Browse available heist targets displayed as interactive cards with detailed information
- Each target shows:
  - **Name** (e.g., "First National Bank", "Diamond District Museum")
  - **Description** of the target and what makes it challenging
  - **Difficulty rating** (1-5 red stars) indicating complexity and risk
  - **Current vote count** from other players in real-time
- Click **"Vote"** on your preferred target - votes are tallied democratically
- Targets range from easy convenience stores (1-2 stars) to legendary maximum-security facilities (4-5 stars)
- The target with the most votes becomes the crew's objective

**Join the Crew:**

- Click **"Join the Crew"** to open the role selection modal (requires Reddit login)
- Choose from 6 specialized roles, each with unique emoji icons and descriptions:
  - 🧠 **Mastermind**: Plans the entire operation
  - 💻 **Hacker**: Handles all digital security
  - 🎭 **Distraction**: Creates diversions and chaos
  - 🚗 **Getaway**: Ensures swift escape
  - 🕴️ **Inside Person**: Provides insider knowledge
  - 👁️ **Lookout**: Watches for trouble
- Write a **justification** (required) explaining why you're perfect for that role
- Submit your application - each role can only be claimed by one player (first come, first served)
- Watch other players join and see their role justifications displayed on crew cards
- Available roles are color-coded: green (available) or red (taken)

#### 3. **Voting Phase** 🗳️

- Continue voting on targets while more players join the crew
- The interface shows real-time vote counts updating as players participate
- Watch the crew assembly area fill up with player cards showing usernames, roles, and justifications
- The game needs **at least 1 crew member** to proceed to execution (optimized for faster gameplay)
- Once minimum crew size is reached AND a target is selected, the **"🚨 START THE HEIST 🚨"** button appears
- Any crew member can click this dramatic button to begin the execution phase

#### 4. **Execution Phase** ⚡

- **Live Event Feed**: The centerpiece shows AI-generated events streaming in real-time every 3 seconds
- **Event Types** with distinct visual styling:
  - **Successes** (✅): Things going according to plan (green border)
  - **Complications** (⚠️): Unexpected challenges that need to be overcome (yellow border)
  - **Failures** (❌): Things going wrong that hurt the mission (red border)
  - **Plot Twists** (🌪️): Dramatic story developments that change everything (purple border)
- **Active Crew Monitor**: See all crew members with their role icons and usernames
- **Progress Tracking**: Real-time counters show success/failure/complication tallies
- **Event Timeline**: Events appear chronologically with timestamps and "AI Generated" badges
- Events are contextually generated based on your crew composition, target difficulty, and previous events
- The phase continues until the AI determines the heist reaches a natural conclusion

#### 5. **Results Phase** 🏆

- **Final Outcome Calculation**: Based on success rate from all events:
  - **Legendary Success** (80%+ success rate): 🏆 "LEGENDARY SUCCESS! The crew pulled off the impossible!"
  - **Success** (60-79%): ✅ "SUCCESS! The heist went according to plan!"
  - **Partial Success** (40-59%): ⚠️ "PARTIAL SUCCESS! Got away with something, but not everything..."
  - **Failure** (20-39%): ❌ "FAILURE! The crew barely escaped!"
  - **Total Disaster** (<20%): 💥 "TOTAL DISASTER! Everything that could go wrong, did!"
- **Detailed Statistics**: View breakdown of all event types and success percentages
- **Crew Hall of Fame**: See all participants ranked with MVP badges (🥇🥈🥉🏅) and role icons
- **Complete Event Chronicle**: Scroll through the full numbered timeline of your heist story
- **Share Options**: Screenshot results or share the heist story (UI prepared for future Reddit integration)
- **Play Again**: Click "🎯 Plan Another Heist" to restart with a fresh game state

### The Six Heist Roles

Each role is crucial for heist success and influences the AI-generated events. Players must write justifications explaining why they're perfect for their chosen role:

- **🧠 Mastermind**: Plans the entire operation and coordinates the team. AI generates events about strategic decisions, backup plans, and crew coordination.

- **💻 Hacker**: Handles all digital security, cameras, and electronic locks. AI creates events about bypassing security systems, disabling alarms, and technical complications.

- **🎭 Distraction**: Creates diversions, manages crowds, and causes chaos. AI generates events about creating diversions, managing witnesses, and social engineering.

- **🚗 Getaway Driver**: Ensures swift escape routes and transportation. AI creates events about vehicle preparation, escape routes, and pursuit scenarios.

- **🕴️ Inside Person**: Provides insider knowledge and internal access. AI generates events about security schedules, internal layouts, and insider information.

- **👁️ Lookout**: Watches for security, police, and unexpected threats. AI creates events about spotting danger, monitoring communications, and early warning systems.

**Role Strategy**: Having diverse roles increases your chances of success as the AI generates more varied and manageable events. Missing key roles can lead to complications that no one in your crew can handle effectively.

### Pro Tips for Success

- **Diverse Crews Win**: Having all 6 roles filled gives you the best chance of success. Missing roles can lead to complications no one can handle. However, you can now start with just 1 crew member for faster gameplay.

- **Vote Strategically**: Easier targets (1-2 stars) have higher success rates but less exciting stories. Legendary targets (4-5 stars) create more dramatic events but are much harder to pull off successfully.

- **Write Compelling Justifications**: Your role justification is visible to all players and shows you're committed to the heist. Creative, detailed justifications make the experience more immersive for everyone.

- **Watch the Live Feed**: The AI event feed tells an evolving story that builds on previous events. Stay engaged during execution to see how your crew's story unfolds in real-time every 3 seconds.

- **Time Your Entry**: Join early to get your preferred role, but don't worry if you miss the planning phase - you can still watch the execution and results unfold.

- **Mobile Optimized**: The game is designed mobile-first with responsive layouts and touch-friendly interfaces - perfect for playing during Reddit browsing sessions.

- **Coordinate in Comments**: Use the Reddit post comments to coordinate with your crew, discuss strategy, or roleplay your characters for added immersion.

- **Reddit Login Required**: Make sure you're logged into Reddit to join the crew - anonymous users can watch but cannot participate in the heist.

### Getting Started as a Developer

> Make sure you have Node 22 downloaded on your machine before running!

1. Clone this repository
2. Run `npm install` to install dependencies
3. Run `npm run dev` to start development server
4. Open the provided Reddit playtest URL to test the game

## Development Commands

- `npm run dev`: Starts development server with live Reddit integration
- `npm run build`: Builds client and server bundles for production
- `npm run deploy`: Uploads new version to Reddit
- `npm run launch`: Publishes app for Reddit review
- `npm run login`: Authenticates CLI with Reddit account
- `npm run check`: Runs type checking, linting, and formatting

## Game Features

### 🎮 Interactive Gameplay

- Real-time multiplayer collaboration
- Dynamic AI-generated events and complications
- Persistent game state across sessions
- Mobile-optimized interface

### 🏆 Community Features

- Democratic target voting system
- Role-based team coordination
- Reputation tracking and leaderboards
- Reddit user integration

### 🎨 Visual Design

- Cinematic heist theme with dark gradients
- Responsive mobile-first layout
- Intuitive phase-based navigation
- Engaging emoji-based iconography

## Architecture

The game follows a clean client-server architecture:

- **Client** (`src/client/`): React-based UI with game phases and components
- **Server** (`src/server/`): Express API handling game logic and Reddit integration
- **Shared** (`src/shared/`): TypeScript types ensuring type safety across the stack

Game state is persisted using Redis through Devvit's infrastructure, enabling seamless multiplayer experiences and session continuity.

## Deployment

Deploy to Reddit using the Devvit platform:

1. `npm run build` - Build production assets
2. `npm run deploy` - Upload to Reddit
3. `npm run launch` - Submit for review (required for public subreddits)

The game will be available as an interactive post that Reddit users can launch and play collaboratively.
