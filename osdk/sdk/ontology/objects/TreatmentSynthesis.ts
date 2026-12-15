import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { TreatmentEvidenceRecord } from './TreatmentEvidenceRecord.js';
import type { ConditionProfile } from './ConditionProfile.js';
import type { SilenSuiminReview } from './SilenSuiminReview.js';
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

export namespace TreatmentSynthesis {
  export type PropertyKeys =
    | 'createdAt'
    | 'disclaimerText'
    | 'disorderCode'
    | 'disorderName'
    | 'egressPermitted'
    | 'executionMode'
    | 'generatedAt'
    | 'governanceStatus'
    | 'isCurrent'
    | 'reviewId'
    | 'synthesisId'
    | 'treatmentLandscape'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly conditionProfiles: ConditionProfile.ObjectSet;
    readonly evidenceRecords: TreatmentEvidenceRecord.ObjectSet;
    readonly review: $SingleLinkAccessor<SilenSuiminReview>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DisclaimerText'
     */
    readonly disclaimerText: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DisorderCode'
     */
    readonly disorderCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DisorderName'
     */
    readonly disorderName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GeneratedAt'
     */
    readonly generatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsCurrent'
     */
    readonly isCurrent: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ReviewId'
     */
    readonly reviewId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SynthesisId'
     */
    readonly synthesisId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'TreatmentLandscape'
     */
    readonly treatmentLandscape: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<TreatmentSynthesis, TreatmentSynthesis.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof TreatmentSynthesis.Props = keyof TreatmentSynthesis.Props,
  > = $Osdk.Instance<TreatmentSynthesis, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof TreatmentSynthesis.Props = keyof TreatmentSynthesis.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface TreatmentSynthesis extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'TreatmentSynthesis';
  primaryKeyApiName: 'synthesisId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: TreatmentSynthesis.ObjectSet;
    props: TreatmentSynthesis.Props;
    linksType: TreatmentSynthesis.Links;
    strictProps: TreatmentSynthesis.StrictProps;
    requiredProps: 'synthesisId';
    apiName: 'TreatmentSynthesis';
    description: 'A synthesized landscape of treatment options for a specific sleep disorder, aggregating graded evidence and presenting a plain-language comparison.';
    displayName: 'Treatment Synthesis';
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
      conditionProfiles: $ObjectMetadata.Link<ConditionProfile, true>;
      evidenceRecords: $ObjectMetadata.Link<TreatmentEvidenceRecord, true>;
      review: $ObjectMetadata.Link<SilenSuiminReview, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'synthesisId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DisclaimerText'
       */
      disclaimerText: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DisorderCode'
       */
      disorderCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DisorderName'
       */
      disorderName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GeneratedAt'
       */
      generatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsCurrent'
       */
      isCurrent: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReviewId'
       */
      reviewId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SynthesisId'
       */
      synthesisId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TreatmentLandscape'
       */
      treatmentLandscape: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.TreatmentSynthesis';
    status: 'ACTIVE';
    titleProperty: 'synthesisId';
    type: 'object';
    visibility: undefined;
  };
}

export const TreatmentSynthesis = {
  type: 'object',
  apiName: 'TreatmentSynthesis',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'synthesisId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.TreatmentSynthesis',
  },
} satisfies TreatmentSynthesis & { internalDoNotUseMetadata: { rid: string } } as TreatmentSynthesis;
