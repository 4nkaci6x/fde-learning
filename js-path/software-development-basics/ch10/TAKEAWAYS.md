# Chapters 11 and 12: Kinds of developer, and what's next

## Main points

- **Front end:** what runs in the browser. In juniper-takeout, that's `public/`.
- **Back end:** what runs on the server. That's `server.js`, `rules.js` and `store.js`.
- **Full stack:** both. The pickup time was full-stack work.
- **Mobile:** an app people install. It calls the same API as the page.
- **From localhost to the world:** a server on the internet, a domain name, HTTPS, and a way to deploy each new version.

## Beyond the book

1. **Old versions keep calling you.** A website updates for everyone at once. A phone app doesn't, so an old version may call your API for months.
   - Safe: adding a field, such as `pickup_minutes`.
   - Risky: renaming or removing one, such as `total_cents`.
2. **Where an FDE fits:** full stack, plus the customer's systems, plus the customer. The question is less "which part do I build?" and more "which part is the problem in?"

## On the job

Before you change what an API sends, ask: who else is reading this?
