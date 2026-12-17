# Guide: Getting Started

A comprehensive getting started guide.

## Prerequisites

- Node.js 18+
- npm/pnpm/yarn
- Git

## Installation

### Global Install

```bash
npm i -g serve-my-md
```

### Local Install (Recommended)

```bash
npm i -D serve-my-md
npx serve-my-md --directory ./docs
```

## Create Your First Docs

```bash
mkdir my-docs
cd my-docs

# Create index.md
cat > index.md << 'EOF'
# Welcome

This is my documentation site!
EOF

# Create a guide
mkdir guides
cat > guides/index.md << 'EOF'
# Guides

- [Installation](/guides/installation.md)
- [Usage](/guides/usage.md)
EOF

cat > guides/installation.md << 'EOF'
# Installation Guide

Follow these steps to install.
EOF
```

## Run Development Server

```bash
serve-my-md --directory ./my-docs --interactive
```

Or specify directory directly:

```bash
serve-my-md -d ./my-docs
```

## Build for Production

```bash
serve-my-md build -d ./my-docs
```

Output in `my-docs/dist/` — ready to deploy.

## Project Structure

```
my-docs/
├── index.md           # Home page
├── smm.config.json    # Optional config
├── .smmignore         # Optional ignore rules
├── public/            # Optional static assets
├── guides/
│   ├── index.md       # Guides landing
│   ├── installation.md
│   └── usage.md
└── (Reference)/       # Grouper
    ├── api.md
    └── cli.md
```

## Next Steps

- [Configuration Guide](/guides/configuration.md)
- [Deployment Guide](/guides/deployment.md)
- [CLI Reference](/api/cli-commands.md)