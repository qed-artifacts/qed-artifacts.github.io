# QED Artifacts public site

This repository is the canonical public website and lightweight-app host for
[qedartifacts.org](https://qedartifacts.org/). It contains only material that is
appropriate for unrestricted public access.

The canonical repository is owned by the `qed-artifacts` organization at
<https://github.com/qed-artifacts/qed-artifacts.github.io>. Contributors use
their individual GitHub identities; no personal account owns the site repository.

## Repository boundaries

- **This repository:** the public organizational website, open documentation,
  the serial Dictionary of Quality under `dictionary/`, and lightweight
  browser-only applications under `apps/`.
- **QED-AI Operations Hub:** a separate private/local repository for governance
  records, meeting data, signatures, source intake, and internal operations.
- **Signing portal:** a separate restricted application because it accepts
  attributed signatures and writes durable records.

Never copy private records, residential addresses, credentials, signatures,
meeting recordings, unredacted filings, internal source corpora, or personal
data into this repository or its build output.

Dictionary pages are generated from exact authorized release manifests in the
private `qed-artifacts/dictionary-of-quality` publication store. Only the
public HTML is copied here. Original dictionary prose and constructed examples
are offered under CC0 1.0; cited third-party works retain their own rights.

## Public-app structure

Each lightweight app lives at `apps/<app-slug>/` and is listed in
`apps/catalog.json`. Shared public assets belong under `apps/shared/`; an app
must not reach into the private Operations Hub or signing portal.

See [`apps/README.md`](apps/README.md) for the placement decision and release
checklist.

## Publishing model

GitHub Pages publishes the static site from this repository. Apps hosted here
must work as HTML, CSS, JavaScript, and public static assets. A tool that needs
server-side processing, authentication, confidential inputs, durable writes,
or an independent compliance boundary belongs in a separate repository and
hosted service, with a catalog link from this site.

## Website analytics

The public pages load `assets/analytics-consent.js` and
`assets/analytics-consent.css`. The Google Analytics 4 tag for the QED-AI
Website property (`G-B7RCEWCGDY`) loads only after a visitor allows analytics.
The privacy notice lives at `/privacy/`, and the footer offers a persistent
Privacy choices control. New pages must include both shared assets and a
visible link to that notice. Advertising consent remains denied. The web
stream has Enhanced Measurement on, with Site Search off; its data-redaction
settings redact the glossary's `q` and `rq` URL query values. Keep the stream
settings and privacy notice aligned if the site's search or measurement
behavior changes.

## Visual system

Every public page loads `assets/styles.css`, which imports the shared cool-color
tokens from `assets/theme.css`. Follow [the visual system guide](docs/visual-system.md)
for new pages and run `node scripts/check-visual-system.mjs` before release.

## Released glossary page

`dictionary/glossary/index.html` is generated from the public
`qed-artifacts/dictionary-of-quality-content` catalog and exact, versioned
objects. The private Dictionary store remains the editorial authority; only
its approved, tagged GitHub releases enter this page. The page contains no
private source records and is not an editable glossary store.

After a new glossary publication is verified and its public commit tagged,
check out that exact public content tag and run:

```text
node scripts/build-glossary-page.mjs --source PATH_TO_PUBLIC_CONTENT_CHECKOUT --tag GLOSSARY_TAG
node scripts/build-glossary-page.mjs --source PATH_TO_PUBLIC_CONTENT_CHECKOUT --tag GLOSSARY_TAG --check
```

The compiler runs the public repository validator, confirms that the tag
points at the checked-out commit, and creates the page from `catalog.json` and
its referenced public JSON objects. Propose the generated change through a
reviewed site pull request. Do not import unpublished objects or copy text
from the private collection into this repository.

When the tagged public content includes `relations/studio-working.v1.json`,
the compiler shows its owner-approved working relationships separately from
the archived reviewed graph. Quality is the fixed editorial center of the
constellation. Its rings are layout, not a measure of conceptual closeness,
importance, or evidence strength. A focused term shows scoped incoming and
outgoing links, their recorded direction, and whether Studio marked a link
possible. Connection theme, relation type, modality, and relationship search
filter the map and the full accessible relation list. Map focus does not
narrow that list. The separate Studio draft references and coverage view is
navigation only. All terms, links, counts, and relationship labels derive
from the validated tagged public collection. Aliases remain distinct
navigation routes. `node scripts/test-glossary-relations-page.mjs`
builds a local synthetic fixture under `out/glossary-relations-fixture/` for
UI checks; it is not public dictionary content. The `--output SITE_FILE`
builder option permits a local preview without changing the canonical page.

Released terms appear in collapsible A–Z sections. Search reveals matching sections; each compact term shows its definition, with explanation and version link on demand. At wider widths the term grid uses two or three columns. Alphabet links and object deep links open the relevant section. Run `node scripts/test-glossary-search.mjs` to check filtering, controls, and generated grouping.

The glossary compiler, search script, and page styling are offered under
Apache-2.0 in `LICENSE-CODE`. Released glossary prose follows each public
object's CC0-1.0 declaration.
