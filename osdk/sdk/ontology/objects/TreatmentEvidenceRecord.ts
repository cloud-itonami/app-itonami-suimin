import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { SourceWhitelistEntry } from './SourceWhitelistEntry.js';
import type { TreatmentSynthesis } from './TreatmentSynthesis.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace TreatmentEvidenceRecord {
  export type PropertyKeys =
    | 'abstractSummary'
    | 'createdAt'
    | 'egressPermitted'
    | 'evidenceId'
    | 'executionMode'
    | 'governanceStatus'
    | 'gradeLevel'
    | 'publicationYear'
    | 'sourceIdentifier'
    | 'studyDesign'
    | 'synthesisId'
    | 'treatmentModality'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly sourceEntries: SourceWhitelistEntry.ObjectSet;
    readonly synthesis: $SingleLinkAccessor<TreatmentSynthesis>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AbstractSummary'
     */
    readonly abstractSummary: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EvidenceId'
     */
    readonly evidenceId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GradeLevel'
     */
    readonly gradeLevel: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PublicationYear'
     */
    readonly publicationYear: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SourceIdentifier'
     */
    readonly sourceIdentifier: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'StudyDesign'
     */
    readonly studyDesign: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SynthesisId'
     */
    readonly synthesisId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TreatmentModality'
     */
    readonly treatmentModality: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<TreatmentEvidenceRecord, TreatmentEvidenceRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof TreatmentEvidenceRecord.Props = keyof TreatmentEvidenceRecord.Props,
  > = $Osdk.Instance<TreatmentEvidenceRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof TreatmentEvidenceRecord.Props = keyof TreatmentEvidenceRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface TreatmentEvidenceRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'TreatmentEvidenceRecord';
  primaryKeyApiName: 'evidenceId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: TreatmentEvidenceRecord.ObjectSet;
    props: TreatmentEvidenceRecord.Props;
    linksType: TreatmentEvidenceRecord.Links;
    strictProps: TreatmentEvidenceRecord.StrictProps;
    requiredProps: 'evidenceId';
    apiName: 'TreatmentEvidenceRecord';
    description: 'A single evidence item (RCT, systematic review, cohort study, guideline) extracted from a whitelisted source and graded via GRADE methodology.';
    displayName: 'Treatment Evidence Record';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      sourceEntries: $ObjectMetadata.Link<SourceWhitelistEntry, true>;
      synthesis: $ObjectMetadata.Link<TreatmentSynthesis, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'evidenceId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AbstractSummary'
       */
      abstractSummary: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EvidenceId'
       */
      evidenceId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GradeLevel'
       */
      gradeLevel: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PublicationYear'
       */
      publicationYear: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SourceIdentifier'
       */
      sourceIdentifier: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'StudyDesign'
       */
      studyDesign: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SynthesisId'
       */
      synthesisId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TreatmentModality'
       */
      treatmentModality: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.TreatmentEvidenceRecord';
    status: 'ACTIVE';
    titleProperty: 'evidenceId';
    type: 'object';
    visibility: undefined;
  };
}

export const TreatmentEvidenceRecord = {
  type: 'object',
  apiName: 'TreatmentEvidenceRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'evidenceId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.TreatmentEvidenceRecord',
  },
} satisfies TreatmentEvidenceRecord & { internalDoNotUseMetadata: { rid: string } } as TreatmentEvidenceRecord;
