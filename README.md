## Furniture Campaign Agent

Generate polished, ready-to-launch advertising copy for premium furniture pieces. Supply a product profile and the agent assembles a showroom-worthy campaign set including headline, hook, narrative, highlights, and CTA tuned to your brand voice.

### Getting Started

```
npm install
npm run dev
```

Visit `http://localhost:3000` to interact with the agent.

### Available Scripts

- `npm run dev` – Start the local development server.
- `npm run build` – Create an optimized production build.
- `npm start` – Serve the production build locally.
- `npm run lint` – Run Next.js lint checks.

### Tech Stack

- Next.js 14 (App Router)
- React 18
- TypeScript

### Deploying

```
npm run build
vercel deploy --prod --yes --token $VERCEL_TOKEN --name agentic-b4d6a051
```

Ensure `$VERCEL_TOKEN` is available in the environment.
