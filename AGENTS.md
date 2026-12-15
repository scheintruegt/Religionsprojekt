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

## Presentation styling
- Keep the school presentation palette in src/styles.css semantic tokens so the visual theme remains consistent.
- Keep the epoch content in src/lib/epochen.ts and presentation markup in src/routes/index.tsx so visual revisions do not change educational content.
- Keep the current section in the validated `folie` URL search parameter so shared links and reloads retain the presentation position.
- Store church photos as CDN asset pointers and keep captions, dimensions, and license attribution with the epoch data so images remain stable and traceable.
- Resolve CDN asset pointer URLs against the published Lovable origin, not the current host, because standalone Cloudflare deployments do not serve the Lovable asset proxy.
- Render every slide on the fixed 1920×1080 `.slide-content` stage and size its text with the `--slide-*` tokens in src/styles.css, never viewport-relative utilities, so screenshots match Keynote's 16:9 format at any screen size.
- The PDF download is a prebuilt file in public/downloads generated from the `?ansicht=druck` print view; rerun scripts/export-pdf.py after any slide content or design change so the PDF never goes stale.
