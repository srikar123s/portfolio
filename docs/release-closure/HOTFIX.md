# Document-only privacy hotfix

The current overlay contains the approved résumé and the three unchanged public-safe patent excerpts. The ZIP SHA-256 is
`766e70f117345589889e4ec9506caa96bcc1e95946039bd7e68b72210e3f0849`.
[Download the current overlay](../../.tmp-resume-review/privacy-hotfix.zip) · [Per-file digests and local readback](../resume-review/hotfix-verification.json).

The overlay packages the approved PDF under the existing live résumé filename to replace the old bytes in place. It matches the submitted original byte for byte and retains its phone number and credential links. Earlier hotfix archives are historical.

## Before touching the service

1. Obtain explicit authorization for the four PDFs on the named service and approved HTTPS aliases. The known host is `portfolio-2ba9.onrender.com`. Record the active deployment ID, exact source revision or artifact, service type, serving root and cache controls. [Authorization checklist](checklist.html).
2. Copy the exact **currently served** artifact or check out its exact source revision in an isolated work area. For static artifacts the destination is the site root. For source-driven deployments use the existing app's source asset directory that maps to those four URLs. Record the active shell digest and existing deploy command. The Phase 13 runbook describes the separate full-candidate workflow. [Runbook](../phase-13/RELEASE.md).
3. Verify the ZIP hash and overlay exactly the four files below. Compare the isolated staged artifact to its starting point. The diff must list only the four PDF paths. Smoke-test the current root and a case route without changing their bytes or route configuration.

| Public URL | Size | SHA-256 |
| --- | ---: | --- |
| `/multi-hazard.pdf` | 63,208 B | `9eda2d6fe990d0aa6815242d779e929c2772b27571a410367097b224232e2435` |
| `/multi%20hazard.pdf` | 63,208 B | same excerpt digest |
| `/Multi-Hazard-Patent-Report.pdf` | 63,208 B | same excerpt digest |
| `/Srikar-Yalamarthi-Resume.pdf` | 69,939 B | `eb12c38ba9b17b6ca89166f92f268a0479b903e2ba64fda21491c5b7731c60a1` |

## After authorization and replacement

Invalidate the four paths at the serving cache and check known previews and aliases. Run the existing readback verifier on each approved origin, then verify an ordinary cached request and a fresh browser download of each file. Record status, MIME, size, digest and deployment ID. Compare the active shell to the preflight digest.

```powershell
$env:PYTHONPATH = '.tmp-phase12/tools'
python docs/resume-review/hotfix.py --verify $approvedOrigin
```

If any URL serves unexpected bytes, restrict that path at the serving layer under the operator's authorization, correct the staged overlay and repeat validation. Keep the obsolete PDFs out of recovery artifacts. Review and restrict any unintended Drive sharing separately with the account owner. A successful document-only replacement clears the obsolete PDF exposure on checked origins. A13 and R03 still require matching verification of the intended site artifact.
