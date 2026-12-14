This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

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

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Testing with Claude Code

The booking tools (list, create, edit and delete bookings) are an MCP server in `mcp/server.mjs`, so Claude Code can book the booth for you. For testers it runs on your own Claude Code and your Pro or Max plan; an API key option comes later.

1. Install Claude Code:

```bash
curl -fsSL https://claude.ai/install.sh | bash
```

2. Run `claude` once and sign in with your Claude account.
3. From this folder, connect the booking tools (they read and write `bookings.db` here, the same file the web app uses):

```bash
claude mcp add --scope project feyphone -- node mcp/server.mjs
```

4. Check everything's ready:

```bash
npm run claude:check
```

It says what's missing and how to fix it: not installed, not signed in, or tools not connected.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
