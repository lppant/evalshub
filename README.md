# EvalsHub

EvalsHub is a premium discovery platform for open-source AI Agent evaluation tools and products. It provides a curated list of evaluations with detailed information, search capabilities, and category-based filtering.

## 🚀 Features

- **Product Discovery**: Explore a curated grid of AI evaluation tools.
- **Advanced Filtering**: Filter tools by categories like Behavioral Evaluation, Web Agents, Observability, and more.
- **Real-time Search**: Find specific tools instantly using the search functionality.
- **Detailed Product Pages**: Deep dive into each tool with installation guides, key features, and use cases.
- **Dark Mode Support**: Seamlessly switch between light and dark themes.
- **Authentication**: Secure access using Clerk.
- **Rate Limiting**: Integrated IP and user-based rate limiting via Upstash Redis.

## 🛠️ Tech Stack

- **Framework**: [Next.js 15+](https://nextjs.org/) (React 19)
- **Styling**: [Tailwind CSS 4](https://tailwindcss.com/)
- **Authentication**: [Clerk](https://clerk.com/)
- **Database/Caching**: [Upstash Redis](https://upstash.com/)
- **Middleware**: Custom Edge middleware for rate limiting and auth routing.
- **Language**: [TypeScript](https://www.typescriptlang.org/)

## 📁 Project Structure

```text
├── app/              # Next.js App Router (pages and layouts)
│   ├── tools/[id]/    # Dynamic routes for tool details
│   └── globals.css    # Tailwind styles
├── components/       # Reusable UI components
├── data/             # Static product data and types
├── module/           # Shared logic (e.g., rate limiting)
├── public/           # Static assets
└── proxy.ts          # Middleware configuration
```

## 🚦 Getting Started

### Prerequisites

- Node.js 18+
- Clerk Account
- Upstash Redis Account

### Installation

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/your-username/evalshub.git
    cd evalshub
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Environment Variables:**
    Create a `.env.local` file with the following:
    ```env
    NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=...
    CLERK_SECRET_KEY=...
    UPSTASH_REDIS_REST_URL=...
    UPSTASH_REDIS_REST_TOKEN=...
    ```

4.  **Run the development server:**
    ```bash
    npm run dev
    ```

Open [http://localhost:3000](http://localhost:3000) to see the result.

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
