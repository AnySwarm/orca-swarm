# Contributing to Atlas

Keep instructions general. A change should work on unfamiliar projects and preserve the user's scope. Illustrate it with a redacted request and explain which role owns the response. Use fictional examples for screenshots and docs.

## Local checks

Use Node.js 24+, Python 3.10+ and Orca 1.4.305 or later. The first two commands work without an Orca installation.

```sh
node --test tests/*.test.mjs
python3 scripts/review-atlas.py
orca plugin types .
orca plugin validate .
orca plugin inspect .
orca plugin check .
orca plugin test .
```

Review the code before running tests. The last two commands run local code. The review script generates a five-file ZIP, SHA-256 and line-by-line HTML and Markdown in `dist/`. No live Bot folder is needed.

## Maintainer release checklist

1. Update versions and changelog. If the template changes, publish a clean Orca copy with only the reviewed role and skills. Exclude memory, private data, credentials, tools and bindings.
2. Test a fresh install and compare its five files with the source bundle. Update both READMEs and the panel link and tests. Confirm the optional panel works without project access.
3. Run the checks above in a clean checkout. Review the exact file list and the access requested by the manifest. Keep screenshots of real environments private.
4. Tag the verified commit with the manifest version prefixed by `v`. Attach the source ZIP and checksum to the GitHub release. Check [community directory status](https://orca.dev/plugins/anyswarm/orca-swarm). See [Orca’s listing requirements](https://orca.dev/plugins/add).
