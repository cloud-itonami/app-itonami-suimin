import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-suimin under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objTreatmentEvidenceRecord = defineObject({
  apiName: "TreatmentEvidenceRecord",
  displayName: "Treatment Evidence Record",
  pluralDisplayName: "Treatment Evidence Records",
  description: "A single evidence item (RCT, systematic review, cohort study, guideline) extracted from a whitelisted source and graded via GRADE methodology.",
  primaryKeyPropertyApiName: "evidenceId",
  titlePropertyApiName: "evidenceId",
  implementsInterfaces: interfaceMapping,
  properties: {
    evidenceId: str(),
    sourceIdentifier: str(),
    studyDesign: str(),
    gradeLevel: str(),
    treatmentModality: str(),
    publicationYear: int(),
    abstractSummary: str(),
    synthesisId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSourceWhitelistEntry = defineObject({
  apiName: "SourceWhitelistEntry",
  displayName: "Source Whitelist Entry",
  pluralDisplayName: "Source Whitelist Entrys",
  description: "An approved evidence source (journal, database, guideline body) registered in the whitelist; only whitelisted sources may contribute evidence.",
  primaryKeyPropertyApiName: "whitelistId",
  titlePropertyApiName: "whitelistId",
  implementsInterfaces: interfaceMapping,
  properties: {
    whitelistId: str(),
    sourceName: str(),
    sourceType: str(),
    isApproved: bool(),
    approvalDate: ts(),
    reviewerNote: str(),
    evidenceId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTreatmentSynthesis = defineObject({
  apiName: "TreatmentSynthesis",
  displayName: "Treatment Synthesis",
  pluralDisplayName: "Treatment Synthesises",
  description: "A synthesized landscape of treatment options for a specific sleep disorder, aggregating graded evidence and presenting a plain-language comparison.",
  primaryKeyPropertyApiName: "synthesisId",
  titlePropertyApiName: "synthesisId",
  implementsInterfaces: interfaceMapping,
  properties: {
    synthesisId: str(),
    disorderCode: str(),
    disorderName: str(),
    treatmentLandscape: str(),
    disclaimerText: str(),
    generatedAt: ts(),
    isCurrent: bool(),
    reviewId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objReferralPathway = defineObject({
  apiName: "ReferralPathway",
  displayName: "Referral Pathway",
  pluralDisplayName: "Referral Pathways",
  description: "A routing definition connecting a sleep disorder to local sleep-medicine institutions (sleep-specialty clinics, certified sleep-testing facilities).",
  primaryKeyPropertyApiName: "pathwayId",
  titlePropertyApiName: "pathwayId",
  implementsInterfaces: interfaceMapping,
  properties: {
    pathwayId: str(),
    targetDisorderCode: str(),
    institutionType: str(),
    regionCode: str(),
    routingPriority: int(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objConditionProfile = defineObject({
  apiName: "ConditionProfile",
  displayName: "Condition Profile",
  pluralDisplayName: "Condition Profiles",
  description: "A curated profile of a sleep disorder including clinical characteristics, diagnostic criteria references, and treatment-relevant parameters.",
  primaryKeyPropertyApiName: "profileId",
  titlePropertyApiName: "profileId",
  implementsInterfaces: interfaceMapping,
  properties: {
    profileId: str(),
    disorderCode: str(),
    disorderName: str(),
    symptomList: str(),
    diagnosticCriteria: str(),
    treatmentRelevant: bool(),
    lastUpdated: ts(),
    synthesisId: str(),
    pathwayId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSilenSuiminReview = defineObject({
  apiName: "SilenSuiminReview",
  displayName: "Silent Suimin Review",
  pluralDisplayName: "Silent Suimin Reviews",
  description: "An editorial review record documenting constitutional compliance checks (ADR-2606072800 N1-N10) against generated artifacts.",
  primaryKeyPropertyApiName: "reviewId",
  titlePropertyApiName: "reviewId",
  implementsInterfaces: interfaceMapping,
  properties: {
    reviewId: str(),
    artifactType: str(),
    artifactId: str(),
    complianceStatus: str(),
    violations: str(),
    reviewedAt: ts(),
    reviewerId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkEvidenceFromSource = defineLink({
  apiName: "evidenceFromSource",
  one: {
    object: objTreatmentEvidenceRecord,
    metadata: {
      apiName: "sourceEntries",
      displayName: "sourceEntries",
      pluralDisplayName: "sourceEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSourceWhitelistEntry,
    metadata: {
      apiName: "evidenceRecords",
      displayName: "evidenceRecords",
      pluralDisplayName: "evidenceRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "evidenceId",
});

export const linkSynthesisIncludesEvidence = defineLink({
  apiName: "synthesisIncludesEvidence",
  one: {
    object: objTreatmentSynthesis,
    metadata: {
      apiName: "evidenceRecords",
      displayName: "evidenceRecords",
      pluralDisplayName: "evidenceRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTreatmentEvidenceRecord,
    metadata: {
      apiName: "synthesis",
      displayName: "synthesis",
      pluralDisplayName: "synthesis",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "synthesisId",
});

export const linkSynthesisForCondition = defineLink({
  apiName: "synthesisForCondition",
  one: {
    object: objTreatmentSynthesis,
    metadata: {
      apiName: "conditionProfiles",
      displayName: "conditionProfiles",
      pluralDisplayName: "conditionProfiles",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objConditionProfile,
    metadata: {
      apiName: "synthesis",
      displayName: "synthesis",
      pluralDisplayName: "synthesis",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "synthesisId",
});

export const linkReferralForCondition = defineLink({
  apiName: "referralForCondition",
  one: {
    object: objReferralPathway,
    metadata: {
      apiName: "conditionProfiles",
      displayName: "conditionProfiles",
      pluralDisplayName: "conditionProfiles",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objConditionProfile,
    metadata: {
      apiName: "referralPathways",
      displayName: "referralPathways",
      pluralDisplayName: "referralPathways",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "pathwayId",
});

export const linkReviewCoversArtifact = defineLink({
  apiName: "reviewCoversArtifact",
  one: {
    object: objSilenSuiminReview,
    metadata: {
      apiName: "synthesisRecords",
      displayName: "synthesisRecords",
      pluralDisplayName: "synthesisRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTreatmentSynthesis,
    metadata: {
      apiName: "review",
      displayName: "review",
      pluralDisplayName: "review",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "reviewId",
});

export const actionApproveSourceWhitelist = defineCreateObjectAction({
  objectType: objSourceWhitelistEntry,
  apiName: "approve-source-whitelist",
  displayName: "Approve Source Whitelist",
  description: "Approve a new evidence source onto the whitelist, setting isApproved to true and recording the approval timestamp.",
  status: "active",
  parameterConfiguration: {
    whitelistId: reqStr(),
    sourceName: reqStr(),
    sourceType: reqStr(),
    isApproved: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionGenerateTreatmentSynthesis = defineCreateObjectAction({
  objectType: objTreatmentSynthesis,
  apiName: "generate-treatment-synthesis",
  displayName: "Generate Treatment Synthesis",
  description: "Create a new treatment synthesis artifact for a given sleep disorder by aggregating all whitelisted evidence records and applying GRADE grading.",
  status: "active",
  parameterConfiguration: {
    synthesisId: reqStr(),
    disorderCode: reqStr(),
    disorderName: reqStr(),
    treatmentLandscape: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionConductSilenReview = defineCreateObjectAction({
  objectType: objSilenSuiminReview,
  apiName: "conduct-silen-review",
  displayName: "Conduct Silen Review",
  description: "Run a constitutional compliance review (ADR-2606072800 N1-N10) against a generated artifact and record the compliance verdict.",
  status: "active",
  parameterConfiguration: {
    reviewId: reqStr(),
    artifactType: reqStr(),
    artifactId: reqStr(),
    complianceStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateReferralPathway = defineCreateObjectAction({
  objectType: objReferralPathway,
  apiName: "activate-referral-pathway",
  displayName: "Activate Referral Pathway",
  description: "Activate a referral pathway for a specific sleep disorder and region, making it available for routing.",
  status: "active",
  parameterConfiguration: {
    pathwayId: reqStr(),
    targetDisorderCode: reqStr(),
    institutionType: reqStr(),
    regionCode: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateConditionProfile = defineCreateObjectAction({
  objectType: objConditionProfile,
  apiName: "update-condition-profile",
  displayName: "Update Condition Profile",
  description: "Update a condition profile with new diagnostic criteria references or symptom information from authoritative sources.",
  status: "active",
  parameterConfiguration: {
    profileId: reqStr(),
    disorderCode: reqStr(),
    disorderName: reqStr(),
    symptomList: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
