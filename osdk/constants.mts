export const REPO_FULL_NAME = "cloud-itonami/app-itonami-suimin" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-suimin-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.suiminsleepevidence" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiSuimin" as const;
export const ONTOLOGY_DISPLAY_NAME = "Suimin Sleep-Disorder Evidence Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for curating, synthesizing, and routing sleep-disorder treatment evidence exclusively from whitelisted authoritative sources while enforcing constitutional non-diagnostic boundaries." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "suiminSleepEvidenceToRepositoryAnchor",
    "fromObject": "ConditionProfile",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "suiminSleepEvidenceToCanonicalParent",
    "fromObject": "ConditionProfile",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 3 as const;
export const SDK_PACKAGE_NAME = "@itonami/suimin-sleep-evidence-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ConditionProfile": "entityId",
  "SourceWhitelistEntry": "entityId",
  "TreatmentEvidenceRecord": "entityId",
  "TreatmentSynthesis": "entityId",
  "ReferralPathway": "entityId",
  "SilenSuiminReview": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "update-condition-profile": {
    "objectType": "ConditionProfile",
    "primaryKey": "entityId"
  },
  "approve-source-whitelist": {
    "objectType": "SourceWhitelistEntry",
    "primaryKey": "entityId"
  },
  "conduct-silen-review": {
    "objectType": "SilenSuiminReview",
    "primaryKey": "entityId"
  },
  "generate-treatment-synthesis": {
    "objectType": "TreatmentSynthesis",
    "primaryKey": "entityId"
  },
  "activate-referral-pathway": {
    "objectType": "ReferralPathway",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
