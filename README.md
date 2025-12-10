# AiGitsi - Video Conference App

A modern, secure video conferencing application built with Next.js, React, Shadcn UI, and Jitsi Meet.

## Features

✨ **Beautiful UI** - Premium glassmorphic design with smooth animations
🔒 **Secure** - End-to-end encrypted video calls powered by Jitsi Meet
🎥 **HD Quality** - Crystal clear video and audio
👥 **Unlimited Participants** - Host meetings with as many people as you need
🌐 **No Account Required** - Just enter a room name and start meeting
📱 **Responsive** - Works on desktop, tablet, and mobile devices

## Tech Stack

- **Next.js 16** - React framework with App Router
- **TypeScript** - Type-safe development
- **Shadcn UI** - Beautiful, accessible component library
- **Tailwind CSS v4** - Modern utility-first CSS
- **Jitsi Meet** - Open-source video conferencing platform
- **Lucide React** - Beautiful icon library

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd aigitsi
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Usage

1. **Enter Your Name** - Type your display name
2. **Create or Join a Room** - Enter a room name or click "Generate" for a random one
3. **Click "Join Meeting"** - Start your video conference!

### Meeting Controls

- 🎤 **Microphone** - Toggle audio on/off
- 📹 **Camera** - Toggle video on/off
- 🖥️ **Screen Share** - Share your screen
- 💬 **Chat** - Open the chat panel
- 👥 **Participants** - View participant list
- ⚙️ **Settings** - Adjust audio/video settings
- 📞 **Leave** - End the call

## Project Structure

```
aigitsi/
├── src/
│   ├── app/
│   │   ├── layout.tsx       # Root layout with metadata
│   │   ├── page.tsx         # Main page component
│   │   └── globals.css      # Global styles and animations
│   ├── components/
│   │   ├── ui/              # Shadcn UI components
│   │   ├── landing-page.tsx # Landing page with room creation
│   │   └── jitsi-meeting.tsx # Video conference component
│   └── lib/
│       └── utils.ts         # Utility functions
├── public/                  # Static assets
└── package.json
```

## Customization

### Changing Colors

Edit `src/app/globals.css` to modify the color scheme. The app uses CSS custom properties for theming.

### Jitsi Configuration

Modify the Jitsi options in `src/components/jitsi-meeting.tsx`:

```typescript
const options = {
  roomName: roomName,
  configOverwrite: {
    // Add your custom Jitsi config here
  },
  interfaceConfigOverwrite: {
    // Add your custom interface config here
  },
};
```

### Using Your Own Jitsi Server

Replace `meet.jit.si` with your own Jitsi server domain in `jitsi-meeting.tsx`:

```typescript
const domain = 'your-jitsi-server.com';
```

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import your repository on [Vercel](https://vercel.com)
3. Deploy with one click!

### Other Platforms

Build the production bundle:

```bash
npm run build
npm start
```

## Features in Detail

### Landing Page
- Animated gradient backgrounds
- Glassmorphic card design
- Random room name generator
- Feature showcase
- Responsive layout

### Video Conference
- Custom control bar
- Real-time participant count
- Audio/video toggle
- Screen sharing
- Chat integration
- Settings panel
- Fullscreen mode
- Loading states
- Smooth animations

## Browser Support

- Chrome/Edge (recommended)
- Firefox
- Safari
- Opera

## License

MIT License - feel free to use this project for your own purposes!

## Acknowledgments

- [Jitsi Meet](https://jitsi.org/) - Open-source video conferencing
- [Shadcn UI](https://ui.shadcn.com/) - Component library
- [Next.js](https://nextjs.org/) - React framework
- [Tailwind CSS](https://tailwindcss.com/) - CSS framework

## Support

For issues or questions, please open an issue on GitHub.

---

Built with ❤️ using Next.js and Jitsi Meet
