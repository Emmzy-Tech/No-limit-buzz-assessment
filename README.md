# Arnergy Frontend Assessment for Dreef

This is a Next.js project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app), implementing the provided dashboard design.

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## My Process

### Approach
I approached this build with a mobile-first mindset, ensuring the layout adapts seamlessly from small screens to large desktops. I broke down the design into reusable components (`Navbar`, `Sidebar`, `ProjectHeader`, `StatsRow`, etc.) to maintain a clean codebase and separation of concerns. I iteratively refined the **Project Tracker** to strictly adhere to the design specifications, paying close attention to nested indentation, color matching, and typography.

### Architectural Decisions
- **Next.js App Router**: Leveraged for its modern file-system based routing and server components.
- **Tailwind CSS**: Chosen for rapid styling and ease of responsive adjustments directly in the markup.
- **Framer Motion**: Integrated for high-performance, declarative animations. Used for the smooth counting animation of stats and the slide/fade transitions between dashboard tabs ("Project Details" vs "Project Tracker").
- **Lucide React**: Used for lightweight, consistent iconography that matches the design aesthetic.
- **Component Composition**: The page layout is composed of specialized components (e.g., `ProjectInfoGrid`, `ChallengesSection`, `ProjectTracker`), keeping the main `page.tsx` readable and focused on layout and state management.

### Challenges & Solutions
- **Complex Nested UI**: The "Project Tracker" required a specific nested layout with indentation (Tracker -> Item -> Sub-items). I solved this by structuring the data hierarchically and mapping it to flexbox layouts with precise left-border styling to create the visual hierarchy without cluttered markup.
- **Animation Smoothness**: Implementing tab transitions that didn't cause layout shifts was a concern. I utilized `framer-motion`'s `AnimatePresence` with `mode="wait"` to ensure the exiting component is removed before the new one enters, resulting in a clean UI switch.
- **Responsive Tables/Steppers**: To prevent layout breakage on mobile, I used `overflow-x-auto` for horizontally wide elements like the stepper and transaction details row, ensuring all content remains accessible without breaking the viewport width.
- **Asset Availability**: Without direct access to the original icon assets or images, I used Lucide React icons as close approximations and CSS-styled placeholders.

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
