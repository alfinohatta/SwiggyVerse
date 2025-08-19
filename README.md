# SwiggyVerse - Interactive 3D Realistic Website

This is a Next.js-based web application that serves as a modern, interactive, and 3D realistic version of the Swiggy website. It's designed to provide an immersive user experience with visually rich animations and a clean, responsive layout.

## Tech Stack

This project is built with a modern tech stack to ensure high performance, scalability, and a great developer experience.

- **Framework**: [Next.js](https://nextjs.org/) (v15) - A React framework for building full-stack web applications.
- **UI Components**: [ShadCN UI](https://ui.shadcn.com/) - A collection of re-usable UI components for React.
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) - A utility-first CSS framework for rapid UI development.
- **3D Graphics**: [Three.js](https://threejs.org/) - A JavaScript library for creating and displaying animated 3D computer graphics in a web browser.
- **Programming Language**: [TypeScript](https://www.typescriptlang.org/) - A statically typed superset of JavaScript.

## Project Structure

The project follows a standard Next.js App Router structure, with components and other modules organized for clarity and maintainability.

```
/
├── public/                 # Static assets (images, models, etc.)
├── src/
│   ├── app/                # Next.js App Router pages and layouts
│   │   ├── globals.css     # Global CSS styles
│   │   ├── layout.tsx      # Root layout component
│   │   └── page.tsx        # Main page component
│   ├── components/         # Reusable React components
│   │   ├── layout/         # Layout components (Header, Footer)
│   │   ├── sections/       # Components for each section of the page
│   │   ├── three-scenes/   # 3D scene components using Three.js
│   │   └── ui/             # ShadCN UI components
│   ├── hooks/              # Custom React hooks
│   └── lib/                # Utility functions
├── package.json            # Project dependencies and scripts
└── tailwind.config.ts      # Tailwind CSS configuration
```

## Getting Started

Follow these steps to set up and run the project locally on your development machine.

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or later)
- [npm](https://www.npmjs.com/) or [Yarn](https://yarnpkg.com/)

### Installation

1.  **Clone the repository:**

    ```bash
    git clone https://github.com/your-username/swiggyverse.git
    cd swiggyverse
    ```

2.  **Install dependencies:**

    Using npm:
    ```bash
    npm install
    ```

    Or using Yarn:
    ```bash
    yarn install
    ```

### Running the Development Server

Once the dependencies are installed, you can start the development server:

```bash
npm run dev
```

Or using Yarn:

```bash
yarn dev
```

The application will be available at `http://localhost:9002`.

## Building for Production

To create a production-ready build, run the following command:

```bash
npm run build
```

This will generate an optimized version of the application in the `.next` directory. You can then start the production server with:

```bash
npm run start
```
