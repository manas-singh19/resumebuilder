## Blueprint

### Overview

This project is a web-based generative AI application that allows users to generate text content based on predefined or custom goals. The application provides a user-friendly interface for selecting goals, inputting custom requests, and viewing the generated results.

### Features

*   **Predefined Goals**: A list of common content creation tasks for users to choose from.
*   **Custom Goal Input**: A textarea for users to enter their own specific goals.
*   **Content Generation**: A "Generate" button to trigger the AI-powered content generation.
*   **Result Display**: A card to display the generated content.
*   **Responsive Design**: The application is designed to work on various screen sizes.

### Styling

*   **Framework**: Tailwind CSS
*   **Component Library**: shadcn/ui
*   **Theme**: Default shadcn/ui theme with a dark mode option.
*   **Font**: Inter
*   **Icons**: Lucide React

### Current Plan: Visual Enhancement

1.  **Improve Typography and Color**: Introduce a more dynamic color scheme and refine the typography to create a clearer visual hierarchy.
2.  **Add a Background Texture**: Apply a subtle noise texture to the background for a more premium feel.
3.  **Enhance Interactivity**: Add icons to the predefined goal buttons and a "glow" effect on hover to make the interface more interactive.

### File Structure

```
/
├── public/
│   ├── next.svg
│   └── vercel.svg
├── src/
│   ├── app/
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── components/
│   │   └── ui/
│   │       ├── button.tsx
│   │       ├── card.tsx
│   │       └── textarea.tsx
│   └── lib/
│       └── utils.ts
├── .eslintrc.json
├── .gitignore
├── components.json
├── next-env.d.ts
├── next.config.mjs
├── package-lock.json
├── package.json
├── postcss.config.mjs
├── README.md
├── tailwind.config.ts
└── tsconfig.json
```
