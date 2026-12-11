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

## Project rules

- Offer data (plan prices, Cakto checkout links, deliverables, bonuses, offer terms, FAQ answers, real product screenshots, buyer reviews) lives only in `src/config/offer.ts`; components read from it so the owner edits one file.
- Meta Pixel base code, the UTMify script and the Microsoft Clarity tag are injected once, as inline scripts in `RootShell` `<head>` (`src/routes/__root.tsx`), from `src/lib/tracking/scripts.ts`; never add them elsewhere (duplicate events).
- The UTMify and Clarity script strings must stay byte-identical to what the owner supplied.
- Purchase is never fired from the site; it must come from the payment provider's confirmed-payment integration.
- Checkout links are built by `buildCheckoutUrl` (original link params > UTMify-added params > captured UTMs, set-if-absent) so nothing is duplicated or overwritten.
- Demo values in product mockups must carry the "Exemplo ilustrativo" tag until replaced by real screenshots.
- Reviews render only through `publishedReviews`/`averageRating` (`src/lib/reviews.ts`): authorized, not hidden, rating 1–5; with none published the section shows only a "reviews will appear here" note so no fictitious proof ever shows.
- The index route renders AmigurumiLanding; offer copy and conditions come from offer.ts, while tracking modules remain independent to prevent duplicate events.
- Retain the internal essential plan identifier for the basic tier to preserve checkout tracking compatibility; the displayed plan name comes from the offer configuration.
- Illustrative crochet gallery media uses CDN pointers, fixed aspect ratios and lazy loading below the hero to keep initial delivery lightweight.
- Claims about payment type, guarantee and support render only from `OFFER_TERMS` in `src/config/offer.ts`; while a term is unset the page makes no claim about it beyond legal defaults.
- Product demonstration media is configured in `src/config/offer.ts` through CDN asset pointers; use a lightweight poster, fixed aspect ratio and `preload="none"` so the video downloads only on playback.
- Tailwind excludes unused template UI controls and tests from scanning; register each UI component used by the app explicitly in `src/styles.css` so initial CSS stays small without losing live control styles.
