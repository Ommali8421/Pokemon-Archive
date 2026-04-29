# Pokémon Character Archive

Explore the original 151 Pokémon with this interactive archive application. Built with modern web technologies, this app allows you to browse, search, and view detailed stats, abilities, and descriptions for every Pokémon from the Kanto region.

![Pokémon Character Archive Banner](https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6)

## Features

- **Pokémon Browsing**: View the complete list of Gen 1 Pokémon.
- **Search & Filter**: Quickly find Pokémon by name, ID, or type.
- **Detailed Profiles**: View official artwork, types, abilities, base stats, and pokedex descriptions.
- **Type-Themed UI**: Dynamic styling based on Pokémon types.
- **Responsive Design**: Optimized for both desktop and mobile devices.
- **Modern UI**: Clean interface with smooth animations and a Pokéball loader.

## Tech Stack

- **Frontend Framework**: [React](https://react.dev/)
- **Build Tool**: [Vite](https://vitejs.dev/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Animations**: [Motion](https://motion.dev/)
- **Data Source**: [PokéAPI](https://pokeapi.co/)

## Getting Started

Follow these instructions to get a copy of the project up and running on your local machine.

### Prerequisites

- [Node.js](https://nodejs.org/) (v16 or higher)
- [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)

### Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/Ommali8421/Pokemon-Archive.git
   cd Pokemon-Archive
   ```

2. **Set up environment variables**

   Copy the `.env.example` file to `.env` and fill in your API keys:

   ```bash
   cp .env.example .env
   ```

3. **Install dependencies**

   ```bash
   npm install
   ```

3. **Start the development server**

   ```bash
   npm run dev
   ```

   The application will be available at `http://localhost:3000`.

## Project Structure

```
pokemon-character-archive/
├── src/
│   ├── components/       # Reusable UI components (Card, Modal, Loader)
│   ├── hooks/            # Custom React hooks (useDebounce)
│   ├── lib/              # Utility functions and type-specific colors
│   ├── services/         # API service functions (pokeapi.ts)
│   ├── App.tsx           # Main application logic and layout
│   └── main.tsx          # Application entry point
├── public/               # Static assets
├── package.json          # Project dependencies and scripts
├── tsconfig.json         # TypeScript configuration
└── vite.config.ts        # Vite configuration
```

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is open source and available under the [MIT License](LICENSE).

## Acknowledgments

- Data provided by the excellent [PokéAPI](https://pokeapi.co/)
- Images sourced from official Pokémon artwork
