# Bookmark Manager Application

A full-stack bookmark manager application built with Next.js, TypeScript, and MongoDB for the Figmenta admission test.

## Tech Stack

- **Frontend**: Next.js 16, React 19.2.3, TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: Custom-built with Tailwind CSS
- **Backend**: Next.js App Router API routes
- **Database**: MongoDB
- **Validation**: Custom validation logic
- **Linting & Formatting**: Biome
- **Icons**: Lucide React

## Features

- View, add, edit, and delete bookmarks
- Search bookmarks by title or URL
- Filter bookmarks by tags
- Responsive design
- Form validation
- Seed data initialization

## Setup Instructions

1. **Clone the repository**:
   ```bash
   git clone <your-repo-url>
   cd figmenta-assignment
   ```

2. **Install dependencies**:
   ```bash
   pnpm install
   ```

3. **Set up environment variables**:
   Create a `.env.local` file in the project root with your MongoDB connection string:
   ```
   MONGO_URI=your_mongodb_connection_string
   ```

4. **Run the development server**:
   ```bash
   pnpm dev
   ```

5. **Open the application**:
   Visit [http://localhost:3000](http://localhost:3000) in your browser.

## API Endpoints

- `GET /api/bookmarks` - Get all bookmarks (with optional tag filtering via ?tag=value)
- `POST /api/bookmarks` - Create a new bookmark
- `PUT /api/bookmarks/:id` - Update a bookmark by ID
- `DELETE /api/bookmarks/:id` - Delete a bookmark by ID

## Time Spent

Approximately 90 minutes to implement all MVP requirements.

## Assumptions Made

- Used MongoDB for data persistence as it's more robust than in-memory storage
- Implemented client-side search/filtering in addition to server-side filtering
- Used Next.js API routes for backend functionality, which runs alongside the frontend
- Created a responsive UI that works well on different screen sizes

## AI Tools Used

- Qwen Code (for code generation and assistance)
- GitHub Copilot (for code suggestions)

## Learn More

To learn more about the technologies used in this project, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.
- [MongoDB Documentation](https://www.mongodb.com/docs/) - learn about MongoDB operations.
- [Tailwind CSS Documentation](https://tailwindcss.com/docs) - learn about styling utilities.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
