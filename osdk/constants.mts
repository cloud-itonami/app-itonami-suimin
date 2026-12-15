export const REPO_FULL_NAME = "cloud-itonami/app-itonami-suimin" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-suimin-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.suiminsleepevidence" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiSuimin" as const;
export const ONTOLOGY_DISPLAY_NAME = "Suimin Sleep-Disorder Evidence Synthesis" as const;
export const ONTOLOGY_SUMMARY = "Ontology for curating, grading, and synthesizing treatment evidence from whitelisted sleep-disorder sources and routing users to local sleep-medicine institutions." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/suimin-sleep-evidence-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "TreatmentEvidenceRecord": "evidenceId",
  "SourceWhitelistEntry": "whitelistId",
  "TreatmentSynthesis": "synthesisId",
  "ReferralPathway": "pathwayId",
  "ConditionProfile": "profileId",
  "SilenSuiminReview": "reviewId"
} as const;
export const ACTION_BINDINGS = {
  "approve-source-whitelist": {
    "objectType": "SourceWhitelistEntry",
    "primaryKey": "whitelistId"
  },
  "generate-treatment-synthesis": {
    "objectType": "TreatmentSynthesis",
    "primaryKey": "synthesisId"
  },
  "conduct-silen-review": {
    "objectType": "SilenSuiminReview",
    "primaryKey": "reviewId"
  },
  "activate-referral-pathway": {
    "objectType": "ReferralPathway",
    "primaryKey": "pathwayId"
  },
  "update-condition-profile": {
    "objectType": "ConditionProfile",
    "primaryKey": "profileId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
