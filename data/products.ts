export type ProductCategory =
    | "Behavioral Evaluation"
    | "Web/Browser Agents"
    | "Observability & Tracing"
    | "General LLM Evals"
    | "Benchmarking"
    | "ML Platforms";

export interface Product {
    id: string;
    name: string;
    tagline: string;
    category: ProductCategory;
    description: string;
    features: string[];
    useCases: string[];
    installation: string;
    documentation: string;
    repoUrl: string;
    stars: number;
    license: string;
}

export const products: Product[] = [
    {
        id: "bloom",
        name: "Bloom",
        tagline: "Behavioral evaluation for frontier AI models",
        category: "Behavioral Evaluation",
        description: "Behavioral evaluation framework for frontier AI models, enabling systematic testing of model behaviors across diverse scenarios.",
        features: [
            "Systematic behavior testing across diverse scenarios",
            "Frontier AI model evaluation",
            "Comprehensive test suite generation",
            "Automated evaluation workflows"
        ],
        useCases: [
            "Testing AI model safety and alignment",
            "Evaluating model behavior in edge cases",
            "Systematic frontier model assessment"
        ],
        installation: "pip install bloom-eval",
        documentation: "https://github.com/modelfoundry/bloom#readme",
        repoUrl: "https://github.com/modelfoundry/bloom",
        stars: 1200,
        license: "MIT"
    },
    {
        id: "petri",
        name: "Petri",
        tagline: "Advanced behavioral testing for AI agents",
        category: "Behavioral Evaluation",
        description: "Advanced behavioral testing suite for AI agents with focus on complex interaction patterns and edge case discovery.",
        features: [
            "Complex interaction pattern analysis",
            "Edge case discovery and testing",
            "Advanced behavioral metrics",
            "Multi-agent scenario testing"
        ],
        useCases: [
            "Testing complex agent interactions",
            "Discovering behavioral edge cases",
            "Validating agent decision-making"
        ],
        installation: "npm install @petri/ai-testing",
        documentation: "https://petri-ai.github.io/docs",
        repoUrl: "https://github.com/petri-ai/petri",
        stars: 850,
        license: "Apache 2.0"
    },
    {
        id: "bananalyzer",
        name: "Bananalyzer",
        tagline: "Evaluation for web and browser agents",
        category: "Web/Browser Agents",
        description: "Specialized evaluation tool for web and browser-based AI agents, tracking navigation patterns and interaction quality.",
        features: [
            "Web navigation pattern tracking",
            "Browser interaction quality metrics",
            "Automated UI testing for agents",
            "Session replay and analysis"
        ],
        useCases: [
            "Testing web automation agents",
            "Evaluating browser-based AI assistants",
            "Monitoring web scraping agent quality"
        ],
        installation: "pip install bananalyzer",
        documentation: "https://bananalyzer.github.io",
        repoUrl: "https://github.com/reworkd/bananalyzer",
        stars: 620,
        license: "MIT"
    },
    {
        id: "langfuse",
        name: "Langfuse",
        tagline: "Open-source LLM engineering platform",
        category: "Observability & Tracing",
        description: "Open-source LLM engineering platform for debugging, testing, and monitoring AI applications with detailed tracing capabilities.",
        features: [
            "Real-time tracing and debugging",
            "Prompt management and versioning",
            "User feedback collection",
            "Performance analytics and dashboards",
            "Cost tracking and optimization"
        ],
        useCases: [
            "Debugging production LLM applications",
            "Monitoring prompt performance",
            "Collecting and analyzing user feedback",
            "Optimizing LLM costs"
        ],
        installation: "pip install langfuse",
        documentation: "https://langfuse.com/docs",
        repoUrl: "https://github.com/langfuse/langfuse",
        stars: 5400,
        license: "MIT"
    },
    {
        id: "phoenix",
        name: "Phoenix",
        tagline: "ML observability for LLM applications",
        category: "Observability & Tracing",
        description: "ML observability platform for LLM applications featuring real-time monitoring, tracing, and performance analytics.",
        features: [
            "Real-time monitoring and alerts",
            "Distributed tracing for LLM workflows",
            "Performance analytics and insights",
            "Embedding and prompt analysis",
            "Drift detection and monitoring"
        ],
        useCases: [
            "Monitoring production LLM systems",
            "Detecting model drift and anomalies",
            "Analyzing embedding quality",
            "Performance optimization"
        ],
        installation: "pip install arize-phoenix",
        documentation: "https://docs.arize.com/phoenix",
        repoUrl: "https://github.com/Arize-ai/phoenix",
        stars: 3800,
        license: "Apache 2.0"
    },
    {
        id: "opik",
        name: "Opik",
        tagline: "Production-ready observability for LLM apps",
        category: "Observability & Tracing",
        description: "Production-ready observability solution for LLM apps with comprehensive logging, tracing, and evaluation workflows.",
        features: [
            "Comprehensive logging and tracing",
            "Evaluation workflow automation",
            "Multi-provider LLM support",
            "Custom metric tracking",
            "Team collaboration features"
        ],
        useCases: [
            "Tracking LLM application behavior in production",
            "Collaborative evaluation workflows",
            "Multi-model comparison and benchmarking"
        ],
        installation: "pip install opik",
        documentation: "https://www.comet.com/docs/opik",
        repoUrl: "https://github.com/comet-ml/opik",
        stars: 2100,
        license: "Apache 2.0"
    },
    {
        id: "deepeval",
        name: "DeepEval",
        tagline: "Comprehensive LLM evaluation framework",
        category: "General LLM Evals",
        description: "Comprehensive evaluation framework for LLMs with built-in metrics for hallucination, relevance, and factual consistency.",
        features: [
            "Built-in hallucination detection",
            "Relevance and coherence metrics",
            "Factual consistency checking",
            "Custom metric creation",
            "Integration with popular frameworks"
        ],
        useCases: [
            "Evaluating LLM output quality",
            "Detecting hallucinations and factual errors",
            "Benchmarking model performance",
            "Quality assurance for LLM applications"
        ],
        installation: "pip install deepeval",
        documentation: "https://docs.confident-ai.com",
        repoUrl: "https://github.com/confident-ai/deepeval",
        stars: 3200,
        license: "Apache 2.0"
    },
    {
        id: "rogue",
        name: "Rogue",
        tagline: "Testing framework for AI agents",
        category: "General LLM Evals",
        description: "Robust testing framework designed specifically for AI agents, supporting unit tests, integration tests, and behavioral testing.",
        features: [
            "Unit and integration testing for agents",
            "Behavioral test scenarios",
            "Mocking and stubbing for LLM calls",
            "CI/CD integration support",
            "Test coverage reporting"
        ],
        useCases: [
            "Testing AI agent functionality",
            "Continuous integration for agent systems",
            "Regression testing for agent updates"
        ],
        installation: "npm install @rogue/testing",
        documentation: "https://rogue-ai.github.io/docs",
        repoUrl: "https://github.com/rogue-ai/rogue",
        stars: 1500,
        license: "MIT"
    },
    {
        id: "agentbench",
        name: "AgentBench",
        tagline: "Standardized benchmarking for AI agents",
        category: "Benchmarking",
        description: "Standardized benchmarking suite for evaluating AI agent performance across multiple tasks and environments.",
        features: [
            "Standardized benchmark tasks",
            "Multi-environment testing",
            "Performance comparison tools",
            "Leaderboard and results tracking",
            "Extensible benchmark framework"
        ],
        useCases: [
            "Benchmarking agent performance",
            "Comparing different agent architectures",
            "Research and academic evaluation"
        ],
        installation: "pip install agentbench",
        documentation: "https://github.com/THUDM/AgentBench#readme",
        repoUrl: "https://github.com/THUDM/AgentBench",
        stars: 2700,
        license: "Apache 2.0"
    },
    {
        id: "mlflow",
        name: "MLflow",
        tagline: "End-to-end ML platform",
        category: "ML Platforms",
        description: "End-to-end ML platform with experiment tracking, model registry, and deployment capabilities for AI development lifecycle.",
        features: [
            "Experiment tracking and versioning",
            "Model registry and management",
            "Model deployment and serving",
            "Project reproducibility",
            "Multi-framework support"
        ],
        useCases: [
            "Managing ML experiment lifecycle",
            "Versioning and deploying models",
            "Tracking LLM fine-tuning experiments",
            "Team collaboration on ML projects"
        ],
        installation: "pip install mlflow",
        documentation: "https://mlflow.org/docs/latest/index.html",
        repoUrl: "https://github.com/mlflow/mlflow",
        stars: 18500,
        license: "Apache 2.0"
    },
    {
        id: "inspect-ai",
        name: "Inspect AI",
        tagline: "Framework for LLM evaluations",
        category: "General LLM Evals",
        description: "Framework for large language model evaluations with customizable test suites and detailed performance analysis.",
        features: [
            "Customizable evaluation test suites",
            "Detailed performance analytics",
            "Multi-model comparison",
            "Security and safety testing",
            "Automated reporting"
        ],
        useCases: [
            "Comprehensive LLM evaluation",
            "Model safety and security testing",
            "Regulatory compliance checking"
        ],
        installation: "pip install inspect-ai",
        documentation: "https://ukgovernmentbeis.github.io/inspect_ai",
        repoUrl: "https://github.com/UKGovernmentBEIS/inspect_ai",
        stars: 2900,
        license: "MIT"
    },
    {
        id: "agentops",
        name: "AgentOps",
        tagline: "Observability platform for AI agents",
        category: "Observability & Tracing",
        description: "Purpose-built observability platform for AI agents with session tracking, error monitoring, and performance insights.",
        features: [
            "Session tracking and replay",
            "Error monitoring and alerting",
            "Performance metrics and insights",
            "Agent workflow visualization",
            "Cost and token tracking"
        ],
        useCases: [
            "Monitoring agent behavior in production",
            "Debugging agent failures",
            "Optimizing agent performance",
            "Tracking operational costs"
        ],
        installation: "pip install agentops",
        documentation: "https://docs.agentops.ai",
        repoUrl: "https://github.com/AgentOps-AI/agentops",
        stars: 1800,
        license: "MIT"
    }
];
