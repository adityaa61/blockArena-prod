# Block Arena - Blockchain NFT Card Battle Game

A cyberpunk-themed blockchain-based NFT card game with turn-based PvP battles, featuring on-chain gameplay mechanics and immersive visual effects.

## Overview

Block Arena is a high-fidelity prototype showcasing an interactive NFT card battle game with:
- **Mint NFT Cards**: Create unique battle cards with randomized stats, elements, and special abilities
- **Turn-Based Combat**: Strategic 5-turn battles with Attack, Defend, and Special Ability mechanics
- **Elemental System**: 5 elements (Fire, Water, Electric, Earth, Dark) with advantage/disadvantage mechanics
- **Critical Hits**: Chance-based critical strikes for massive damage
- **Energy System**: Build up energy to unleash powerful special abilities
- **Player Progression**: Track wins, losses, XP, and card collections
- **Cyberpunk Aesthetics**: Neon glow effects, particle animations, and immersive UI

## Game Mechanics

### Card Attributes
- **Attack**: Base damage output (30-100)
- **Defense**: Damage reduction (30-100)
- **Element**: Fire, Water, Electric, Earth, or Dark
- **Special Ability**: Unique power that costs 30 energy
- **Crit Chance**: Probability of dealing 1.5x damage (8-35%)
- **Rarity**: Common, Rare, or Legendary (affects stat multipliers)

### Battle System
- **5 Turns**: Each battle lasts up to 5 turns
- **Actions**: 
  - Attack: Deal damage based on attack stat
  - Defend: Increase defense by 1.8x for opponent's turn
  - Special: Use special ability (costs 30 energy, deals 1.8x damage)
- **Energy**: Starts at 50, regenerates 15 per turn, max 100
- **Element Advantages**: Deal 30% more damage against weak elements
  - Fire → Earth, Dark
  - Water → Fire, Earth
  - Electric → Water, Dark
  - Earth → Electric, Fire
  - Dark → Water, Electric
- **Critical Hits**: Random chance based on card's crit stat for 1.5x damage

### Victory Conditions
- Reduce opponent's HP to 0
- Have more HP than opponent after 5 turns

## Tech Stack

- **Frontend**: React, TypeScript, Tailwind CSS
- **UI Components**: Shadcn UI with custom cyberpunk theme
- **Animations**: Framer Motion, custom CSS animations, Canvas particle effects
- **Routing**: Wouter
- **State Management**: React hooks
- **Backend**: Express.js (ready for Web3 integration)

## Project Structure

```
client/
├── src/
│   ├── components/
│   │   ├── NFTCard.tsx           # Card display with flip animation
│   │   ├── BattleArena.tsx       # Main battle interface
│   │   ├── WalletConnect.tsx     # Wallet connection UI
│   │   ├── MintCard.tsx          # Card minting interface
│   │   ├── InventoryGrid.tsx     # Card collection display
│   │   ├── PlayerStats.tsx       # Player statistics
│   │   ├── Header.tsx            # Navigation header
│   │   ├── HeroSection.tsx       # Landing page hero
│   │   └── ParticleEffect.tsx    # Victory/mint celebrations
│   ├── pages/
│   │   ├── home.tsx              # Landing page
│   │   ├── mint.tsx              # Minting page
│   │   ├── inventory.tsx         # Card collection
│   │   ├── battle.tsx            # Battle arena
│   │   └── profile.tsx           # Player profile
│   └── index.css                 # Cyberpunk theme variables
└── design_guidelines.md          # Design system documentation
```

## Design System

### Colors
- **Primary (Neon Cyan)**: #00FFFF - Main CTAs, active states
- **Secondary (Electric Purple)**: #A855F7 - Highlights, rare items
- **Destructive (Neon Red)**: #EF4444 - Attack actions, damage
- **Success (Neon Green)**: #22C55E - Defense, success states

### Typography
- **Display**: Orbitron - Headers and titles
- **Body**: Inter - General content
- **Mono**: JetBrains Mono - Stats, addresses, data

### Effects
- Glow pulse animations on key elements
- Neon box shadows for cards and buttons
- Particle effects on victories and mints
- Smooth card flip transitions
- Damage number floats with critical hit sparkles

## Development

The application runs on port 5000 with Vite HMR for instant updates during development.

## Future Enhancements (Full Implementation)

- Smart contract integration (ERC-721 NFT minting)
- IPFS metadata storage
- MetaMask wallet connection
- On-chain battle result recording
- Marketplace with listings and auctions
- Quest system with rewards
- Global leaderboards
- Card trading functionality
