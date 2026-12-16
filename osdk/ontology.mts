import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objConditionProfile = defineObject({
  apiName: "ConditionProfile",
  displayName: "Condition Profile",
  pluralDisplayName: "Condition Profiles",
  description: "Canonical profile of a sleep disorder (Wave 1 = OSA/CSA) used as the anchor for evidence synthesis and referral routing.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    disorderCode: str(),
    disorderLabel: str(),
    waveNumber: int(),
    isActive: bool(),
    lastUpdated: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSourceWhitelistEntry = defineObject({
  apiName: "SourceWhitelistEntry",
  displayName: "Source Whitelist Entry",
  pluralDisplayName: "Source Whitelist Entrys",
  description: "Governed registry entry for an authoritative evidence source (PubMed, Cochrane, AASM, etc.) admitted under the constitutional whitelist.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sourceName: str(),
    sourceUrl: str(),
    sourceCategory: str(),
    isApproved: bool(),
    approvalTimestamp: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTreatmentEvidenceRecord = defineObject({
  apiName: "TreatmentEvidenceRecord",
  displayName: "Treatment Evidence Record",
  pluralDisplayName: "Treatment Evidence Records",
  description: "Individual evidence record extracted from a whitelisted source, carrying study design, GRADE evidence level, and treatment modality metadata.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    doiOrPmid: str(),
    studyDesign: str(),
    treatmentModality: str(),
    gradeEvidenceLevel: str(),
    extractionTimestamp: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTreatmentSynthesis = defineObject({
  apiName: "TreatmentSynthesis",
  displayName: "Treatment Synthesis",
  pluralDisplayName: "Treatment Synthesises",
  description: "Synthesized landscape of treatment options for a condition, assembled from whitelisted evidence records with mandatory disclaimer attachment.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    synthesisVersion: str(),
    disclaimerAttached: bool(),
    treatmentOptionCount: int(),
    generationTimestamp: ts(),
    isPublished: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objReferralPathway = defineObject({
  apiName: "ReferralPathway",
  displayName: "Referral Pathway",
  pluralDisplayName: "Referral Pathways",
  description: "Routing record connecting a synthesized treatment landscape to local sleep-medicine institutions (sleep specialty clinics, certified sleep-testing facilities).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    institutionName: str(),
    institutionType: str(),
    regionCode: str(),
    isActive: bool(),
    activationTimestamp: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSilenSuiminReview = defineObject({
  apiName: "SilenSuiminReview",
  displayName: "Silent Suimin Review",
  pluralDisplayName: "Silent Suimin Reviews",
  description: "Governed review artifact that audits a synthesis or evidence batch against constitutional constraints (N1-N10) before release.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    reviewScope: str(),
    constitutionalViolations: int(),
    reviewerId: str(),
    reviewTimestamp: ts(),
    isApproved: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkConditionHasEvidenceRecords = defineLink({
  apiName: "conditionHasEvidenceRecords",
  one: {
    object: objConditionProfile,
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
      apiName: "conditionProfile",
      displayName: "conditionProfile",
      pluralDisplayName: "conditionProfile",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEvidenceRecordSourcedFromWhitelist = defineLink({
  apiName: "evidenceRecordSourcedFromWhitelist",
  one: {
    object: objTreatmentEvidenceRecord,
    metadata: {
      apiName: "sourceWhitelistEntries",
      displayName: "sourceWhitelistEntries",
      pluralDisplayName: "sourceWhitelistEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSourceWhitelistEntry,
    metadata: {
      apiName: "evidenceRecord",
      displayName: "evidenceRecord",
      pluralDisplayName: "evidenceRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkConditionProfileHasSynthesis = defineLink({
  apiName: "conditionProfileHasSynthesis",
  one: {
    object: objConditionProfile,
    metadata: {
      apiName: "treatmentSyntheses",
      displayName: "treatmentSyntheses",
      pluralDisplayName: "treatmentSyntheses",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTreatmentSynthesis,
    metadata: {
      apiName: "conditionProfile",
      displayName: "conditionProfile",
      pluralDisplayName: "conditionProfile",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTreatmentSynthesisRoutesToReferral = defineLink({
  apiName: "treatmentSynthesisRoutesToReferral",
  one: {
    object: objTreatmentSynthesis,
    metadata: {
      apiName: "referralPathways",
      displayName: "referralPathways",
      pluralDisplayName: "referralPathways",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objReferralPathway,
    metadata: {
      apiName: "treatmentSynthesis",
      displayName: "treatmentSynthesis",
      pluralDisplayName: "treatmentSynthesis",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSilenReviewAuditsArtifact = defineLink({
  apiName: "silenReviewAuditsArtifact",
  one: {
    object: objSilenSuiminReview,
    metadata: {
      apiName: "auditedSyntheses",
      displayName: "auditedSyntheses",
      pluralDisplayName: "auditedSyntheses",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTreatmentSynthesis,
    metadata: {
      apiName: "silenReview",
      displayName: "silenReview",
      pluralDisplayName: "silenReview",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "suiminSleepEvidenceToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "suiminSleepEvidenceGovernedRecords",
      displayName: "suiminSleepEvidenceGovernedRecords",
      pluralDisplayName: "suiminSleepEvidenceGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objConditionProfile,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "suiminSleepEvidenceToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "suiminSleepEvidenceDomainItems",
      displayName: "suiminSleepEvidenceDomainItems",
      pluralDisplayName: "suiminSleepEvidenceDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objConditionProfile,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionUpdateConditionProfile = defineCreateObjectAction({
  objectType: objConditionProfile,
  apiName: "update-condition-profile",
  displayName: "Update Condition Profile",
  description: "Updates the disorder code, label, or active status of a sleep-disorder condition profile.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    disorderCode: reqStr(),
    disorderLabel: reqStr(),
    waveNumber: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveSourceWhitelist = defineCreateObjectAction({
  objectType: objSourceWhitelistEntry,
  apiName: "approve-source-whitelist",
  displayName: "Approve Source Whitelist",
  description: "Approves a candidate evidence source onto the constitutional whitelist after admission review.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sourceName: reqStr(),
    sourceUrl: reqStr(),
    sourceCategory: reqStr(),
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
  description: "Initiates a constitutional audit (N1-N10 gate check) against a synthesis or evidence batch.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    reviewScope: reqStr(),
    constitutionalViolations: reqInt(),
    reviewerId: reqStr(),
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
  description: "Assembles a treatment-option landscape from approved evidence records for a given condition profile.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    synthesisVersion: reqStr(),
    disclaimerAttached: reqBool(),
    treatmentOptionCount: reqInt(),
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
  description: "Activates a referral routing pathway to a local sleep-medicine institution.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    institutionName: reqStr(),
    institutionType: reqStr(),
    regionCode: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
