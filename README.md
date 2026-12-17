# Equator · Creator Network

An interactive prototype for brands planning a creator campaign. The workspace combines a conversational brief with creator profiles, campaign planning and performance summaries.

![Interactive demo showing recent campaigns, quick actions and an assistant prompt](docs/screenshots/workspace.png)

## Try a discovery session

1. Select **Try Interactive Demo** on the sign-in screen.
2. Choose **Creator Discovery** to see a shortlist with audience fit, rates and engagement.
3. Open **Campaign Planner** to explore the next step, then compare the result with the campaign data in the dashboard.

![Creator discovery conversation with sample matches and engagement details](docs/screenshots/creator-discovery.png)

*Both views use demo content. The rankings illustrate the interface. They do not measure actual creator performance.*

## Architecture and setup

[AppShell](src/components/AppShell.tsx) coordinates the workspace. Compare the [sample conversations](src/data/aiConversations.ts) with [creator records](src/data/creators.ts) and the [Prisma schema](prisma/schema.prisma) to see how the prototype separates the interface from persistent data.

```sh
npm ci --legacy-peer-deps
npm install --no-save --legacy-peer-deps react-is@19
npm run dev
```

Open the local address printed by Next.js. The second command supplies the chart library’s React 19 peer dependency without changing the manifest.

For database work, point `DATABASE_URL` at a disposable PostgreSQL database. Review [the seed script](prisma/seed.ts) first, then run `npm run db:generate`, `npm run db:push` and `npm run db:seed`. Keep credentials for external services on the server.
