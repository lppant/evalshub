import { Product } from "@/data/products";
import Link from "next/link";

interface ProductCardProps {
    product: Product;
}

const categoryColors: Record<string, { bg: string; text: string; border: string }> = {
    "Behavioral Evaluation": {
        bg: "bg-purple-500/10 dark:bg-purple-400/20",
        text: "text-purple-700 dark:text-purple-300",
        border: "border-purple-500/20 dark:border-purple-400/30"
    },
    "Web/Browser Agents": {
        bg: "bg-blue-500/10 dark:bg-blue-400/20",
        text: "text-blue-700 dark:text-blue-300",
        border: "border-blue-500/20 dark:border-blue-400/30"
    },
    "Observability & Tracing": {
        bg: "bg-emerald-500/10 dark:bg-emerald-400/20",
        text: "text-emerald-700 dark:text-emerald-300",
        border: "border-emerald-500/20 dark:border-emerald-400/30"
    },
    "General LLM Evals": {
        bg: "bg-amber-500/10 dark:bg-amber-400/20",
        text: "text-amber-700 dark:text-amber-300",
        border: "border-amber-500/20 dark:border-amber-400/30"
    },
    "Benchmarking": {
        bg: "bg-cyan-500/10 dark:bg-cyan-400/20",
        text: "text-cyan-700 dark:text-cyan-300",
        border: "border-cyan-500/20 dark:border-cyan-400/30"
    },
    "ML Platforms": {
        bg: "bg-indigo-500/10 dark:bg-indigo-400/20",
        text: "text-indigo-700 dark:text-indigo-300",
        border: "border-indigo-500/20 dark:border-indigo-400/30"
    }
};

export default function ProductCard({ product }: ProductCardProps) {
    const colors = categoryColors[product.category] || categoryColors["General LLM Evals"];

    return (
        <Link href={`/tools/${product.id}`} className="block">
            <article
                className="group relative overflow-hidden rounded-2xl border border-zinc-200/80 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-zinc-900/10 dark:border-zinc-800/80 dark:bg-zinc-900/50 dark:hover:shadow-zinc-950/30"
                aria-label={`${product.name} - ${product.category}`}
            >
                {/* Gradient overlay on hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-zinc-100/50 opacity-0 transition-opacity duration-300 group-hover:opacity-100 dark:to-zinc-800/30" />

                <div className="relative z-10">
                    {/* Category Badge */}
                    <div className="mb-4">
                        <span
                            className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium ${colors.bg} ${colors.text} ${colors.border}`}
                        >
                            {product.category}
                        </span>
                    </div>

                    {/* Product Name */}
                    <h3 className="mb-2 text-xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
                        {product.name}
                    </h3>

                    {/* GitHub Stars */}
                    <div className="mb-3 flex items-center gap-1 text-xs text-zinc-500 dark:text-zinc-400">
                        <svg
                            className="h-4 w-4"
                            fill="currentColor"
                            viewBox="0 0 24 24"
                            aria-hidden="true"
                        >
                            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                        </svg>
                        <span className="font-medium">
                            {product.stars >= 1000
                                ? `${(product.stars / 1000).toFixed(1)}k`
                                : product.stars}
                        </span>
                    </div>

                    {/* Description */}
                    <p className="mb-5 line-clamp-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                        {product.description}
                    </p>

                    {/* View Details indicator */}
                    <div className="inline-flex items-center gap-2 text-sm font-medium text-zinc-900 transition-all duration-200 group-hover:gap-3 dark:text-zinc-100">
                        View Details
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
                                d="M9 5l7 7-7 7"
                            />
                        </svg>
                    </div>
                </div>
            </article>
        </Link>
    );
}
