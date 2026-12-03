# Blink Tac Toe 

A unique twist on the classic Tic Tac Toe game where emojis appear and disappear! Built with React and modern web technologies.

##  Features

- **Dynamic Emoji Categories**: Players choose from 6 themed categories:
  -  Animals: 🐶 🐱 🐭 🐹 🐰 🦊 🐻 🐼 🐨
  -  Food: 🍕 🍔 🍟 🌭 🍿 🧁 🍩 🍦 🍓
  -  Sports: ⚽ 🏀 🏈 ⚾ 🎾 🏐 🏉 🎱 🏓
  -  Nature: 🌸 🌹 🌺 🌻 🌴 🌵 🍄 🌍 ⭐
  -  Travel: ✈️ 🚗 🚂 🚢 🚁 🏖️ 🗽 🗿 🏰
  -  Faces: 😀 😎 🤔 😍 🥳 😴 🤯 😇 🥺

- **Vanishing Mechanic**: Each player can only have 3 emojis on the board at once. When placing a 4th emoji, the oldest one disappears (FIFO - First In, First Out). This creates an interesting strategic element where players must consider both placement and timing.

## Tech Stack

- **React 18**: Built with functional components and modern hooks
- **TypeScript**: For type safety and better developer experience
- **Tailwind CSS**: For responsive and beautiful UI design
- **Vite**: For fast development and optimized builds
- **Lucide React**: For minimal, beautiful icons

##  Implementation Details

### Vanishing Feature Implementation

Each player's moves are queued in placement order. A fourth move removes the
first remaining move from that queue and clears its board cell. Placement
order is stable even if two moves have the same timestamp.

##  Future Improvements

Given more time, these features would enhance the game:

1. **Online Multiplayer**
   - Real-time gameplay using WebSocket
   - Player matchmaking
   - Game rooms

2. **Enhanced Animations**
   - Smooth transitions for emoji placement/removal
   - Victory line animations
   - Category selection effects

3. **Game Modes**
   - Single-player vs AI
   - Custom emoji category creation
   - Timed matches

4. **Persistence**
   - Save game statistics
   - Player profiles
   - Achievement system

5. **Accessibility**
   - Screen reader support
   - Keyboard navigation
   - High contrast mode

##  How to Play

1. Each player selects an emoji category
2. Take turns placing emojis on the 3x3 grid
3. Remember: only 3 emojis per player can exist at once
4. Win by getting 3 of your emojis in a line
5. Strategic timing of emoji placement is key!

## 🛠️ Development

```bash
# Install dependencies
npm ci

# Start development server
npm run dev

# Build for production
npm run build
```

Use Node.js 22 or newer. Run `npm run lint` and `npm test` before building.
The build runs TypeScript checks and writes the static site to `dist`.
Use `npm run preview` to test that output locally.

## Deployment

On Vercel, choose Vite, use the repository root, and publish `dist` after
`npm ci && npm run build`. On Render, create a Static Site with the same
build command and publish directory. The game needs no server, database, or
environment variables. If a hosted build fails, check the configured Node
version and application root.
