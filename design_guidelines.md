# Design Guidelines for AI Music Curation App

## Design Approach: Reference-Based (Spotify/YouTube Music Inspired)

This music-focused app requires an experience-driven approach drawing from industry leaders like Spotify and YouTube Music, emphasizing visual appeal and seamless audio experiences.

## Core Design Elements

### Color Palette
- **Primary**: 220 15% 8% (deep charcoal for dark theme dominance)
- **Accent**: 280 100% 70% (vibrant purple for brand identity and CTAs)
- **Background**: 220 13% 12% (slightly lighter charcoal for cards/sections)
- **Text**: 0 0% 95% (near-white for primary text)
- **Secondary Text**: 220 9% 65% (muted gray for metadata)

### Typography
- **Primary**: Inter (clean, modern readability)
- **Display**: Outfit (for headings and brand elements)
- Sizes: text-xs through text-4xl focusing on text-sm, text-base, text-lg, text-xl

### Layout System
Tailwind spacing units: **2, 4, 6, 8, 16** (p-4, m-6, h-8, gap-16, etc.)
This creates consistent rhythm while providing flexibility for music-focused layouts.

### Component Library

#### Navigation
- **Sidebar**: Collapsible left navigation with playlist management
- **Top Bar**: Search, user profile, and AI chat trigger
- **Bottom Player**: Persistent, expandable mini-player (mobile priority)

#### Core Components
- **Playlist Cards**: Album artwork with gradient overlays, rounded-lg corners
- **Track Lists**: Clean rows with play buttons, artist info, duration
- **AI Chat Interface**: Floating or slide-out panel for music requests
- **Player Controls**: Large, touch-friendly buttons with clear iconography

#### Forms & Inputs
- **Search Bar**: Prominent, pill-shaped with voice input option
- **AI Prompt Input**: Conversational text area with suggestion chips
- **Settings Toggles**: Offline sync, quality preferences

#### Data Displays
- **Now Playing**: Large album art with blurred background
- **Queue Management**: Drag-and-drop reorderable list
- **Discovery Sections**: Horizontal scrolling carousels

#### Overlays
- **Player Expansion**: Smooth bottom-sheet animation
- **Playlist Creation**: Modal with AI assistance
- **Offline Downloads**: Progress indicators and storage management

### Key Design Principles

1. **Music-First Layout**: Album artwork and visual hierarchy emphasize the audio experience
2. **Persistent Player**: Bottom player remains accessible across all app states
3. **AI Integration**: Natural language interface feels conversational, not robotic
4. **Offline-Ready**: Clear indicators for downloaded content and sync status
5. **PWA Optimization**: Touch-friendly sizing (minimum 44px targets) and smooth transitions

### Images
- **Hero Section**: Large album artwork or AI-generated playlist visualization as background
- **Playlist Thumbnails**: 200x200px minimum album art grids
- **Artist Images**: Circular avatars throughout the interface
- **Background Treatments**: Subtle gradients derived from currently playing album colors

The design prioritizes the music listening experience while making AI curation feel intuitive and magical through clean, Spotify-inspired interfaces with distinctive purple accenting.