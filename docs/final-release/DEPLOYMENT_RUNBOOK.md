# Candidate review and conditional rollout

**Local only. No permission to publish.** Serve just the extracted contents of `.tmp-phase20/candidate.zip` at the domain root. SHA-256 50472093A0123532B9AA2029F6A93D85C05BAC37A52896D1ADA22055FA93659A. This is the unindexed review build. Keep the repository, .tmp folders, source ZIP, host logs, documents, recordings and trace files private.

## Local setup

Tested with Node 24.19.0 on Windows. The project also specifies Node 22 in .mise.toml. Use the repository root and the npm lockfile. Leave FIGMA_PUBLIC_URL, PORTFOLIO_INDEX_ORIGIN, VITE_PORTFOLIO_V3 and VITE_JOURNEY_SLICE unset. Use a clean copy to avoid touching local evidence.

```powershell
npm ci
npm run typecheck
npm run lint
npm test
npm run format:check
npm audit
npm run build -- --outDir .tmp-phase20/candidate
npm run preview -- --host 127.0.0.1 --port 4220 --outDir .tmp-phase20/candidate
```

For direct inspection of the supplied artifact use the last command only with the existing folder. See [regression](REGRESSION_TEST_REPORT.md) for browser fixtures. The default build disallows indexing. No development server, preview process, frontend environment variables containing secrets or development-mode inline maps belong on a public endpoint.

## After approval only

1. Resolve [open decisions](REMAINING_USER_ACTIONS.md) and explicitly identify the host, public hostname, permitted documents, indexing and exact artifact. Snapshot the currently served release privately. Rehearse [rollback](ROLLBACK_RUNBOOK.md). Do not roll back to unchecked history.
2. If indexing is approved, set PORTFOLIO_INDEX_ORIGIN to just the exact HTTPS origin without a trailing slash in a separate production build. Rerun all release checks, record its new digest and obtain approval for that artifact. The local example.invalid proof exercised 19 route shells including the 15 cases, canonical, description, Open Graph, structured data and sitemap. Never ship that proof. Check favicon, image and unfurl on the real origin.
3. Use a static output directory on Render or Vercel. No pinned provider routing file was found at the repository root. Serve real files and specific index pages before SPA fallback for /work, /journey, /projects and /projects/*, preserving query and fragment. Prefer actual 404s for unknown paths and absent documents. Block dotfiles, source, reports and old PDFs. Do not let missing media resolve to index HTML. Support video byte ranges and correct MIME types.
4. Revalidate HTML, robots, sitemap and mutable assets. Use no-store on sensitive document paths including query variants, purge old aliases, cache fingerprinted assets long-term immutable. Use HTTPS, nosniff and a restrictive referrer policy. Test any CSP in report-only mode first against dynamic styles, fonts and local media.
5. Only after separate authorization stage privately, test all 19 direct pages on refresh, missing paths, mode switches, mobile and keyboard, selected clip playback and all 12 PDF responses per host. Verify actual bytes against integrity.json, check redirects, MIME, cache, HTML release fingerprint, no /@vite/client, maps or private files. Switch atomically only on approval. Repeat externally on the public URL. Record origin, timestamp, package hash, outcomes and field metrics. Roll back immediately for wrong document, owner, blank route or media failure.

