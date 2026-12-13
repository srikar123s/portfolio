# Document-only privacy hotfix

**Historical package.** The résumé in this ZIP was superseded by the submitted replacement. Use the [current document report](../resume-review/REPORT.md) before authorizing any document update.

The overlay contains the four approved PDFs. Its SHA-256 is
`b4ffeb6816b0b726ea09120c1fa50f7fc09f85c1e8edb6bdd9170eb3d89f4c6a`.
[Download the overlay](../phase-13/privacy-hotfix.zip) · [Per-file digests](../phase-13/after/documents.json) · [Local response verification](hotfix-local.json).

## Before touching the service

1. Obtain explicit authorization for the four PDFs on the named service and approved HTTPS aliases. The known host is `portfolio-2ba9.onrender.com`. Record the active deployment ID, exact source revision or artifact, service type, serving root and cache controls. [Authorization checklist](checklist.html).
2. Copy the exact **currently served** artifact or check out its exact source revision in an isolated work area. For static artifacts the destination is the site root. For source-driven deployments use the existing app's source asset directory that maps to those four URLs. Record the active shell digest and existing deploy command. The Phase 13 runbook describes the separate full-candidate workflow. [Runbook](../phase-13/RELEASE.md).
3. Verify the ZIP hash and overlay exactly the four files below. Compare the isolated staged artifact to its starting point. The diff must list only the four PDF paths. Smoke-test the current root and a case route without changing their bytes or route configuration.

| Public URL | Size | SHA-256 |
| --- | ---: | --- |
| `/multi-hazard.pdf` | 63,208 B | `9eda2d6fe990d0aa6815242d779e929c2772b27571a410367097b224232e2435` |
| `/multi%20hazard.pdf` | 63,208 B | same excerpt digest |
| `/Multi-Hazard-Patent-Report.pdf` | 63,208 B | same excerpt digest |
| `/Srikar-Yalamarthi-Resume.pdf` | 5,502 B | `4aa3fbdca94aeaeb38b9f5b52d9fa9c47a36381feb06addd617244af05f7a185` |

## After authorization and replacement

Invalidate the four paths at the serving cache and check known previews and aliases. Run the existing readback verifier on each approved origin, then verify an ordinary cached request and a fresh browser download of each file. Record status, MIME, size, digest and deployment ID. Compare the active shell to the preflight digest.

```powershell
$env:PYTHONPATH = '.tmp-phase12/tools'
python docs/phase-13/hotfix.py --verify $approvedOrigin
```

If any URL serves unexpected bytes, restrict that path at the serving layer under the operator's authorization, correct the staged overlay and repeat validation. Keep the obsolete PDFs out of recovery artifacts. Review and restrict any unintended Drive sharing separately with the account owner. A successful document-only replacement clears the obsolete PDF exposure on checked origins. A13 and R03 still require matching verification of the intended site artifact.
