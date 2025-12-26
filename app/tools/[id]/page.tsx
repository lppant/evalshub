import { products } from "@/data/products";
import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { SignInButton, SignedIn, SignedOut, UserButton } from "@clerk/nextjs";
import ThemeToggle from "@/components/ThemeToggle";

// Generate static params for all products
export async function generateStaticParams() {
    return products.map((product) => ({
        id: product.id,
    }));
}

// Generate metadata for SEO
export async function generateMetadata({
    params,
}: {
    params: Promise<{ id: string }>;
}): Promise<Metadata> {
    const { id } = await params;
    const product = products.find((p) => p.id === id);

    if (!product) {
        return {
            title: "Tool Not Found - EvalsHub",
        };
    }

    return {
        title: `${product.name} - EvalsHub`,
        description: product.tagline + ". " + product.description,
    };
}

export default async function ToolPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const product = products.find((p) => p.id === id);

    if (!product) {
        notFound();
    }

    const categoryColors: Record<string, string> = {
        "Behavioral Evaluation": "bg-purple-500/10 text-purple-700 border-purple-500/20 dark:bg-purple-400/20 dark:text-purple-300 dark:border-purple-400/30",
        "Web/Browser Agents": "bg-blue-500/10 text-blue-700 border-blue-500/20 dark:bg-blue-400/20 dark:text-blue-300 dark:border-blue-400/30",
        "Observability & Tracing": "bg-emerald-500/10 text-emerald-700 border-emerald-500/20 dark:bg-emerald-400/20 dark:text-emerald-300 dark:border-emerald-400/30",
        "General LLM Evals": "bg-amber-500/10 text-amber-700 border-amber-500/20 dark:bg-amber-400/20 dark:text-amber-300 dark:border-amber-400/30",
        "Benchmarking": "bg-cyan-500/10 text-cyan-700 border-cyan-500/20 dark:bg-cyan-400/20 dark:text-cyan-300 dark:border-cyan-400/30",
        "ML Platforms": "bg-indigo-500/10 text-indigo-700 border-indigo-500/20 dark:bg-indigo-400/20 dark:text-indigo-300 dark:border-indigo-400/30",
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-zinc-50 via-white to-zinc-100 dark:from-zinc-950 dark:via-zinc-900 dark:to-zinc-950">
            {/* Header with back button and auth controls */}
            <header className="border-b border-zinc-200/50 bg-white/50 backdrop-blur-xl dark:border-zinc-800/50 dark:bg-zinc-900/50">
                <div className="mx-auto max-w-5xl px-4 py-6 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between">
                        <Link
                            href="/"
                            className="inline-flex items-center gap-2 text-sm font-medium text-zinc-600 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
                        >
                            <svg
                                className="h-4 w-4"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M15 19l-7-7 7-7"
                                />
                            </svg>
                            Back to Tools
                        </Link>

                        <div className="flex items-center gap-4">
                            <SignedOut>
                                <SignInButton mode="modal">
                                    <button className="rounded-lg bg-zinc-900 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200">
                                        Sign In
                                    </button>
                                </SignInButton>
                            </SignedOut>
                            <SignedIn>
                                <UserButton />
                            </SignedIn>
                            <ThemeToggle />
                        </div>
                    </div>
                </div>
            </header>

            <main className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
                {/* Hero Section */}
                <div className="mb-12">
                    <div className="mb-4 flex flex-wrap items-center gap-3">
                        <span className={`inline-flex items-center rounded-full border px-3 py-1 text-sm font-medium ${categoryColors[product.category]}`}>
                            {product.category}
                        </span>
                        <div className="flex items-center gap-1 text-sm text-zinc-500 dark:text-zinc-400">
                            <svg
                                className="h-4 w-4"
                                fill="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                            </svg>
                            <span className="font-medium">
                                {product.stars >= 1000
                                    ? `${(product.stars / 1000).toFixed(1)}k`
                                    : product.stars}
                            </span>
                        </div>
                        <span className="text-sm text-zinc-500 dark:text-zinc-400">
                            {product.license}
                        </span>
                    </div>

                    <h1 className="mb-3 text-4xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-5xl">
                        {product.name}
                    </h1>
                    <p className="mb-6 text-xl text-zinc-600 dark:text-zinc-400">
                        {product.tagline}
                    </p>

                    <div className="flex flex-wrap gap-3">
                        <Link
                            href={product.repoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 rounded-lg bg-zinc-900 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
                        >
                            <svg
                                className="h-4 w-4"
                                fill="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    fillRule="evenodd"
                                    d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                                    clipRule="evenodd"
                                />
                            </svg>
                            View on GitHub
                        </Link>
                        <Link
                            href={product.documentation}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 rounded-lg border border-zinc-200 bg-white px-4 py-2 text-sm font-medium text-zinc-900 transition-colors hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:bg-zinc-800"
                        >
                            <svg
                                className="h-4 w-4"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                                />
                            </svg>
                            Documentation
                        </Link>
                    </div>
                </div>

                {/* Overview Section */}
                <section className="mb-12">
                    <h2 className="mb-4 text-2xl font-bold text-zinc-900 dark:text-zinc-50">
                        Overview
                    </h2>
                    <p className="mb-6 text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">
                        {product.description}
                    </p>

                    {/* Installation */}
                    <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900">
                        <div className="mb-2 text-sm font-medium text-zinc-500 dark:text-zinc-400">
                            Installation
                        </div>
                        <code className="block rounded-lg bg-zinc-100 px-4 py-3 font-mono text-sm text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100">
                            {product.installation}
                        </code>
                    </div>
                </section>

                {/* Features Section */}
                <section className="mb-12">
                    <h2 className="mb-4 text-2xl font-bold text-zinc-900 dark:text-zinc-50">
                        Key Features
                    </h2>
                    <ul className="grid gap-3 sm:grid-cols-2">
                        {product.features.map((feature, index) => (
                            <li
                                key={index}
                                className="flex items-start gap-3 rounded-lg border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900"
                            >
                                <svg
                                    className="mt-0.5 h-5 w-5 flex-shrink-0 text-emerald-600 dark:text-emerald-400"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M5 13l4 4L19 7"
                                    />
                                </svg>
                                <span className="text-zinc-700 dark:text-zinc-300">
                                    {feature}
                                </span>
                            </li>
                        ))}
                    </ul>
                </section>

                {/* Use Cases Section */}
                <section className="mb-12">
                    <h2 className="mb-4 text-2xl font-bold text-zinc-900 dark:text-zinc-50">
                        Use Cases
                    </h2>
                    <div className="space-y-3">
                        {product.useCases.map((useCase, index) => (
                            <div
                                key={index}
                                className="flex items-start gap-3 rounded-lg border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900"
                            >
                                <svg
                                    className="mt-0.5 h-5 w-5 flex-shrink-0 text-blue-600 dark:text-blue-400"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M13 10V3L4 14h7v7l9-11h-7z"
                                    />
                                </svg>
                                <span className="text-zinc-700 dark:text-zinc-300">
                                    {useCase}
                                </span>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Details Grid */}
                <section>
                    <h2 className="mb-4 text-2xl font-bold text-zinc-900 dark:text-zinc-50">
                        Details
                    </h2>
                    <div className="grid gap-4 sm:grid-cols-2">
                        <div className="rounded-lg border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900">
                            <div className="mb-1 text-sm font-medium text-zinc-500 dark:text-zinc-400">
                                Category
                            </div>
                            <div className="text-zinc-900 dark:text-zinc-50">
                                {product.category}
                            </div>
                        </div>
                        <div className="rounded-lg border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900">
                            <div className="mb-1 text-sm font-medium text-zinc-500 dark:text-zinc-400">
                                License
                            </div>
                            <div className="text-zinc-900 dark:text-zinc-50">
                                {product.license}
                            </div>
                        </div>
                        <div className="rounded-lg border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900">
                            <div className="mb-1 text-sm font-medium text-zinc-500 dark:text-zinc-400">
                                GitHub Stars
                            </div>
                            <div className="text-zinc-900 dark:text-zinc-50">
                                {product.stars.toLocaleString()}
                            </div>
                        </div>
                        <div className="rounded-lg border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900">
                            <div className="mb-1 text-sm font-medium text-zinc-500 dark:text-zinc-400">
                                Repository
                            </div>
                            <Link
                                href={product.repoUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-blue-600 hover:underline dark:text-blue-400"
                            >
                                View on GitHub →
                            </Link>
                        </div>
                    </div>
                </section>
            </main>
        </div>
    );
}
