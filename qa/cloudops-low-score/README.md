# CloudOps automatic review fixture

This directory is an intentionally poor static-code-review fixture. It is not
imported, connected to the Spotify application, or added to a workflow. The
Dockerfile stops at RUN false and must not be built or deployed.

Expected pattern findings: two disabled TLS verification settings, SQL string
concatenation, debug output, an unfinished-work marker, a latest image tag,
explicit root user and world-writable permissions. Application code has no
accompanying test changes, which should also lower test-evidence scoring.
There are no passwords, tokens, live database calls or external network calls.

Leave this test PR unmerged; close it after verifying automatic pickup,
recorded evidence, readiness gates and usage in CloudOps.
