# Recall: A Personal AI Prompt Management Tool

## Overview

Recall is a sophisticated, personal AI prompt management tool designed for developers, writers, and creators. It provides an intuitive and visually appealing interface to create, organize, and quickly access a library of reusable prompts. The application runs entirely in the browser, using local storage for speed and privacy, and is built on a modern, robust tech stack.

---

## Core Features

- **Prompt Management:** Full CRUD (Create, Read, Update, Delete) functionality for your prompts. Each prompt capsule stores a title, the full content, associated project, category, version number, and tags.
- **Persistent Local Storage:** Your entire prompt library is saved directly in your browser. This makes the app fast and ensures your data remains private and accessible offline.
- **Project-Based Organization:** Group your prompts into distinct projects (e.g., "Marketing Copy," "Sci-Fi Novel," "Code Generation"). A dedicated "Projects" view allows for easy navigation.
- **Drag-and-Drop Interface:** The main prompt library features a dynamic masonry layout where you can intuitively reorder your prompt cards via drag-and-drop.
- **Favorites System:** Mark your most-used prompts as "Favorites" with a single click for quick access through a dedicated view.
- **Powerful Search & Sorting:** Instantly find any prompt using a global search that scans titles, content, tags, and categories. You can also sort your library by creation date, last modified date, or category.
- **Bulk Import:** Efficiently add multiple prompts at once by pasting them into the bulk import dialog. The app intelligently splits the text into individual prompts.
- **Clipboard Actions:** Each prompt card has convenient one-click buttons to copy the prompt's content or its entire JSON structure to your clipboard.

---

## UI/UX Design

- **Aesthetic:** The design is modern, clean, and professional, with a dark mode default theme that's easy on the eyes. The layout uses soft shadows, rounded corners, and blurred glass-like backgrounds (`backdrop-blur`) to create a sense of depth and focus.
- **Layout:**
  - A fixed, icon-based **sidebar** on the left provides primary navigation between "All Prompts," "Projects," and "Favorites."
  - The main content area features a **responsive masonry grid**, which elegantly arranges prompt cards of varying heights, ensuring no wasted space and creating an organic feel.
- **Color Palette:** The theme is built on a sophisticated palette:
  - **Background:** A very dark, deep blue (`#10214B`) provides a professional canvas.
  - **Primary/Accent:** A warm, golden hue (`#D7BD88`) is used for primary buttons, highlights, and focus rings, creating an elegant contrast.
  - **Cards:** A slightly lighter shade of the background blue with a semi-transparent, blurred effect.
- **Typography:** The app uses the **Inter** font, a clean and highly readable sans-serif that gives the interface a modern and neutral feel.
- **Micro-interactions:** Subtle animations and transitions enhance the user experience. This includes hover effects on cards (lifting and glowing), smooth dialog pop-ups, and animated icons to provide satisfying feedback.

---

## Technical Stack

- **Framework:** **Next.js (App Router)** - For a high-performance, server-aware React application.
- **Language:** **TypeScript** - For robust, type-safe code.
- **UI Components:** **ShadCN/UI** - A collection of beautifully designed and accessible components that are fully customizable.
- **Styling:** **Tailwind CSS** - For a utility-first CSS workflow that enables rapid and consistent styling.
- **Drag & Drop:** **dnd-kit** - A modern, lightweight, and performant library for drag-and-drop interactions.
- **Deployment:** **Firebase Hosting** - For fast, secure, and reliable global hosting.
