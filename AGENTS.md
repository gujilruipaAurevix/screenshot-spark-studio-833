<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project architecture
- Keep the TanStack Start router and shared Coinstax shell in the root layout; this preserves the platform's navigation and hosting integration.
- Keep market response mapping and filtering/sorting in `src/data/markets.ts`; this keeps API data handling separate from presentation.
- Define the Coinstax visual system in `src/styles.css` and use shared dashboard components; this keeps all pages consistent with the reference.
- Fetch public Markets data from CoinMarketCap through a server function, validate provider responses, cache successful results briefly and keep connector credentials server-side.
- Store administrator roles separately and verify them on every AI request; never infer privileges from the browser or signup order.
- Keep diagnostic screenshots transient and validated on both sides; pass image data directly to the vision model rather than storing private screenshots publicly.
- Subscribe to identity changes once in the root auth provider; public settings offers inline sign-in and server functions enforce access.
