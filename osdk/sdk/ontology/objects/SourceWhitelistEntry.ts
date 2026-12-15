import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { TreatmentEvidenceRecord } from './TreatmentEvidenceRecord.js';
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

export namespace SourceWhitelistEntry {
  export type PropertyKeys =
    | 'approvalDate'
    | 'createdAt'
    | 'egressPermitted'
    | 'evidenceId'
    | 'executionMode'
    | 'governanceStatus'
    | 'isApproved'
    | 'reviewerNote'
    | 'sourceName'
    | 'sourceType'
    | 'updatedAt'
    | 'validationDigest'
    | 'whitelistId';

  export interface Links {
    readonly evidenceRecords: $SingleLinkAccessor<TreatmentEvidenceRecord>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ApprovalDate'
     */
    readonly approvalDate: $PropType['timestamp'] | undefined;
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
    readonly evidenceId: $PropType['string'] | undefined;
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
     *   display name: 'IsApproved'
     */
    readonly isApproved: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ReviewerNote'
     */
    readonly reviewerNote: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SourceName'
     */
    readonly sourceName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SourceType'
     */
    readonly sourceType: $PropType['string'] | undefined;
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
    /**
     *   property status: active
     *
     *   display name: 'WhitelistId'
     */
    readonly whitelistId: $PropType['string'];
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<SourceWhitelistEntry, SourceWhitelistEntry.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SourceWhitelistEntry.Props = keyof SourceWhitelistEntry.Props,
  > = $Osdk.Instance<SourceWhitelistEntry, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SourceWhitelistEntry.Props = keyof SourceWhitelistEntry.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface SourceWhitelistEntry extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'SourceWhitelistEntry';
  primaryKeyApiName: 'whitelistId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: SourceWhitelistEntry.ObjectSet;
    props: SourceWhitelistEntry.Props;
    linksType: SourceWhitelistEntry.Links;
    strictProps: SourceWhitelistEntry.StrictProps;
    requiredProps: 'whitelistId';
    apiName: 'SourceWhitelistEntry';
    description: 'An approved evidence source (journal, database, guideline body) registered in the whitelist; only whitelisted sources may contribute evidence.';
    displayName: 'Source Whitelist Entry';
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
      evidenceRecords: $ObjectMetadata.Link<TreatmentEvidenceRecord, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'whitelistId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ApprovalDate'
       */
      approvalDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
      evidenceId: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'IsApproved'
       */
      isApproved: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReviewerNote'
       */
      reviewerNote: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SourceName'
       */
      sourceName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SourceType'
       */
      sourceType: $PropertyDef<'string', 'nullable', 'single'>;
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
      /**
       *   property status: active
       *
       *   display name: 'WhitelistId'
       */
      whitelistId: $PropertyDef<'string', 'non-nullable', 'single'>;
    };
    rid: 'ri.SourceWhitelistEntry';
    status: 'ACTIVE';
    titleProperty: 'whitelistId';
    type: 'object';
    visibility: undefined;
  };
}

export const SourceWhitelistEntry = {
  type: 'object',
  apiName: 'SourceWhitelistEntry',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'whitelistId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.SourceWhitelistEntry',
  },
} satisfies SourceWhitelistEntry & { internalDoNotUseMetadata: { rid: string } } as SourceWhitelistEntry;
