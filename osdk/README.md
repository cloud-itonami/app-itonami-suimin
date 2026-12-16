<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-suimin — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-suimin-v1`
- **Display Name**: Suimin Sleep-Disorder Evidence Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `suiminSleepEvidenceToRepositoryAnchor` -> `gov.RepositoryAnchor`, `suiminSleepEvidenceToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 3 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `ConditionProfile` (PK: `entityId`) — Canonical profile of a sleep disorder (Wave 1 = OSA/CSA) used as the anchor for evidence synthesis and referral routing.
- `SourceWhitelistEntry` (PK: `entityId`) — Governed registry entry for an authoritative evidence source (PubMed, Cochrane, AASM, etc.) admitted under the constitutional whitelist.
- `TreatmentEvidenceRecord` (PK: `entityId`) — Individual evidence record extracted from a whitelisted source, carrying study design, GRADE evidence level, and treatment modality metadata.
- `TreatmentSynthesis` (PK: `entityId`) — Synthesized landscape of treatment options for a condition, assembled from whitelisted evidence records with mandatory disclaimer attachment.
- `ReferralPathway` (PK: `entityId`) — Routing record connecting a synthesized treatment landscape to local sleep-medicine institutions (sleep specialty clinics, certified sleep-testing facilities).
- `SilenSuiminReview` (PK: `entityId`) — Governed review artifact that audits a synthesis or evidence batch against constitutional constraints (N1-N10) before release.
