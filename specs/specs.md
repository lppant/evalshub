# EvalsHub Project Specification

## 1. Overview
**EvalsHub** is a curated directory for open-source AI Agent evaluation products. It serves as a central hub for developers and researchers to discover tools that help them evaluate, benchmark, and monitor their AI agents.

## 2. Goals (MVP)
The primary goal of the MVP is to provide a browsing experience where users can view a collection of relevant tools.

### Core Value Proposition
-   **Discovery**: Easily find specialized tools for agent evaluation.
-   **Categorization**: Understand what part of the stack a tool addresses (e.g., behavioral testing vs. observability).
-   **Open Source Focus**: All listed products are open source, hosted on GitHub.

## 3. Functional Requirements

### 3.1. Display Products
-   **View**: The main page (Home) shall display a grid of product cards.
-   **Content**: Each card must verify the existence of and link to a GitHub repository.

## 4. Data Model
Each "Product" entry will contain the following fields:

| Field | Type | Description | Example |
| :--- | :--- | :--- | :--- |
| **Name** | String | Name of the tool | `Bloom` |
| **Category** | Enum/String | Classification of the tool | `Behavioral Evaluation`, `Observability`, `Testing Framework` |
| **Description** | String | Brief summary of what the tool does | `Behavioral evaluation for frontier AI models.` |
| **Repo URL** | URL | Link to the GitHub repository | `https://github.com/...` |

### Initial Categories (derived from research)
1.  **Behavioral Evaluation** (e.g., Bloom, Petri)
2.  **Web/browser Agents** (e.g., Bananalyzer)
3.  **Observability & Tracing** (e.g., Langfuse, Phoenix, Opik)
4.  **General LLM Evals** (e.g., DeepEval)
5.  **Testing Frameworks** (e.g., Rogue)
6.  **Benchmarking**
7.  **ML Platforms**

## 5. UI/UX Design

### 5.1. Layout
-   **Main Page**: A clean, responsive grid layout.
-   **Header**: "EvalsHub" logo/title and a brief tagline (e.g., "Discover Open Source AI Agent Evals").
-   **Footer**: Simple copyright and links.

### 5.2. Product Card
-   **Visuals**: Clean card design.
-   **Elements**:
    -   **Title**: Bold, prominent.
    -   **Category Badge**: distinct color or style.
    -   **Description**: 2-3 lines max, truncated if necessary.
    -   **Action**: "View on GitHub" button or icon.

### 5.3. Aesthetics
-   **Theme**: Modern, developer-focused (likely dark mode or clean light mode with high contrast).
-   **Interactivity**: Hover effects on cards to indicate clickability.

## 6. Technical Constraints (MVP)
-   **Static Data**: For the MVP, product data can be stored in a static JSON file or hardcoded array.
-   **No User Auth**: No login required.
-   **No Submission Form**: Curated manually for now.