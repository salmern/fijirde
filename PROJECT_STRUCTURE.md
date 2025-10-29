# 📁 The Great Reddit Heist - Project Structure

## 🏗️ Complete File Structure

```
fijirde/
├── 📁 .kiro/                          # Kiro AI Integration
│   └── 📁 hooks/
│       ├── heist-event-generator.md   # AI event generation workflows
│       └── community-content-generator.md # Viral content creation
│
├── 📁 assets/                         # Game Assets
│   ├── default-icon.png              # Def
│   ├── default-splash.png            # Default splash screen
│   ├── loading.gif                   # Loading animation
│   └── heist-icon.svg                # Custom heist-themed icon
│
├── 📁 src/
│   ├── 📁 client/                     # Frontend React Application
│   │   ├── 📁 components/             # Game UI Components
│   │   │   ├── HeistPlanning.tsx     # Target voting & crew assembly
│   │   │   ├── HeistExecution.tsx    # Live event feed & progress
│   │   │   └── HeistResults.tsx      # Outcome & sharing features
│   │   │
│   │   ├── 📁 hooks/                 # React Hooks
│   │   │   └── useHeistGame.ts       # Main game state management
│   │   │
│   │   ├── App.tsx                   # Main app component
│   │   ├── main.tsx                  # React entry point
│   │   ├── index.html                # HTML template
│   │   ├── index.css                 # Global styles
│   │   ├── global.ts                 # Global client utilities
│   │   ├── module.d.ts               # TypeScript declarations
│   │   ├── tsconfig.json             # Client TypeScript config
│   │   └── vite.config.ts            # Client build config
│   │
│   ├── 📁 server/                    # Backend Express API
│   │   ├── 📁 core/                  # Business Logic
│   │   │   ├── post.ts               # Reddit post creation
│   │   │   └── heist-ai.ts           # AI event generation system
│   │   │
│   │   ├── index.ts                  # Main server & API routes
│   │   ├── tsconfig.json             # Server TypeScript config
│   │   └── vite.config.ts            # Server build config
│   │
│   └── 📁 shared/                    # Shared Types & Utilities
│       ├── 📁 types/
│       │   └── api.ts                # Game state & API types
│       └── tsconfig.json             # Shared TypeScript config
│
├── 📁 dist/                          # Build Output (generated)
│   ├── 📁 client/                    # Built frontend assets
│   └── 📁 server/                    # Built server bundle
│
├── 📁 tools/                         # Build Tools
│   └── tsconfig-base.json            # Base TypeScript configuration
│
├── devvit.json                       # Devvit app configuration
├── package.json                      # Dependencies & scripts
├── tsconfig.json                     # Root TypeScript config
├── eslint.config.js                  # Code quality rules
├── .prettierrc                       # Code formatting rules
├── .editorconfig                     # Editor configuration
├── .gitignore                        # Git ignore rules
├── README.md                         # Comprehensive game documentation
├── DEVPOST_SUMMARY.md               # Hackathon submission summary
├── PROJECT_STRUCTURE.md            # This file
└── LICENSE                          # BSD-3-Clause license
```

## 🎯 Key Architecture Decisions

### **Client Architecture**

- **Component-Based**: Each game phase has its own React component
- **Hook-Driven State**: `useHeistGame` manages all game state and API calls
- **Real-Time Updates**: Polling system for live event streaming
- **Mobile-First**: Responsive design optimized for Reddit mobile users

### **Server Architecture**

- **RESTful API**: Clean endpoint design following `/api/*` convention
- **Redis Persistence**: Game state stored in Redis via Devvit
- **AI Integration**: Dedicated `heist-ai.ts` module for content generation
- **Event-Driven**: Asynchronous event generation during heist execution

### **Type Safety**

- **Shared Types**: Common interfaces in `src/shared/types/api.ts`
- **Strict TypeScript**: Full type coverage across client and server
- **API Contracts**: Strongly typed request/response interfaces

### **AI Enhancement**

- **Kiro Hooks**: Documented AI workflows in `.kiro/hooks/`
- **Context-Aware Generation**: AI considers game state for relevant events
- **Transparent AI**: All AI-generated content clearly labeled

## 🚀 Development Workflow

### **Local Development**

```bash
npm run dev          # Start all services (client, server, devvit)
npm run dev:client   # Client-only development
npm run dev:server   # Server-only development
npm run dev:devvit   # Devvit playtest environment
```

### **Quality Assurance**

```bash
npm run check        # Full quality check (types, lint, format)
npm run type-check   # TypeScript compilation check
npm run lint         # ESLint code quality
npm run prettier     # Code formatting
```

### **Production Deployment**

```bash
npm run build        # Build client and server bundles
npm run deploy       # Upload to Reddit
npm run launch       # Publish for review
```

## 🎮 Game Flow Architecture

### **Phase Management**

1. **Planning**: Target selection and crew assembly
2. **Voting**: Democratic target confirmation
3. **Execution**: AI-driven event generation
4. **Results**: Outcome analysis and sharing

### **State Persistence**

- Game state stored in Redis with post-specific keys
- Real-time synchronization across multiple players
- Persistent crew roles and voting history

### **AI Event System**

- Contextual event generation based on crew and target
- Probability-weighted outcomes for balanced gameplay
- Template-based content with dynamic substitution

## 🏆 Hackathon Innovation

This project demonstrates:

✅ **Rapid Development**: Full-featured game built in 24 hours
✅ **AI Integration**: Meaningful use of Kiro for content generation
✅ **Community Focus**: Designed specifically for Reddit culture
✅ **Technical Excellence**: Clean architecture and type safety
✅ **Viral Potential**: Built-in sharing and meme generation features

The Great Reddit Heist showcases how AI can enhance community gaming experiences while maintaining the chaotic, collaborative spirit that makes Reddit special.
ault D
