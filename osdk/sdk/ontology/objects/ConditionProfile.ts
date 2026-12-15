import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { TreatmentSynthesis } from './TreatmentSynthesis.js';
import type { ReferralPathway } from './ReferralPathway.js';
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

export namespace ConditionProfile {
  export type PropertyKeys =
    | 'createdAt'
    | 'diagnosticCriteria'
    | 'disorderCode'
    | 'disorderName'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'lastUpdated'
    | 'pathwayId'
    | 'profileId'
    | 'symptomList'
    | 'synthesisId'
    | 'treatmentRelevant'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly referralPathways: $SingleLinkAccessor<ReferralPathway>;
    readonly synthesis: $SingleLinkAccessor<TreatmentSynthesis>;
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
     *   display name: 'DiagnosticCriteria'
     */
    readonly diagnosticCriteria: $PropType['string'] | undefined;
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
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastUpdated'
     */
    readonly lastUpdated: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PathwayId'
     */
    readonly pathwayId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProfileId'
     */
    readonly profileId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'SymptomList'
     */
    readonly symptomList: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SynthesisId'
     */
    readonly synthesisId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TreatmentRelevant'
     */
    readonly treatmentRelevant: $PropType['boolean'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<ConditionProfile, ConditionProfile.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ConditionProfile.Props = keyof ConditionProfile.Props,
  > = $Osdk.Instance<ConditionProfile, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ConditionProfile.Props = keyof ConditionProfile.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ConditionProfile extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ConditionProfile';
  primaryKeyApiName: 'profileId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ConditionProfile.ObjectSet;
    props: ConditionProfile.Props;
    linksType: ConditionProfile.Links;
    strictProps: ConditionProfile.StrictProps;
    requiredProps: 'profileId';
    apiName: 'ConditionProfile';
    description: 'A curated profile of a sleep disorder including clinical characteristics, diagnostic criteria references, and treatment-relevant parameters.';
    displayName: 'Condition Profile';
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
      referralPathways: $ObjectMetadata.Link<ReferralPathway, false>;
      synthesis: $ObjectMetadata.Link<TreatmentSynthesis, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'profileId';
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
       *   display name: 'DiagnosticCriteria'
       */
      diagnosticCriteria: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastUpdated'
       */
      lastUpdated: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PathwayId'
       */
      pathwayId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProfileId'
       */
      profileId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SymptomList'
       */
      symptomList: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SynthesisId'
       */
      synthesisId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TreatmentRelevant'
       */
      treatmentRelevant: $PropertyDef<'boolean', 'nullable', 'single'>;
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
    rid: 'ri.ConditionProfile';
    status: 'ACTIVE';
    titleProperty: 'profileId';
    type: 'object';
    visibility: undefined;
  };
}

export const ConditionProfile = {
  type: 'object',
  apiName: 'ConditionProfile',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'profileId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ConditionProfile',
  },
} satisfies ConditionProfile & { internalDoNotUseMetadata: { rid: string } } as ConditionProfile;
