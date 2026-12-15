import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace approveSourceWhitelist {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    approvalDate: {
      displayName: 'ApprovalDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    evidenceId: {
      displayName: 'EvidenceId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isApproved: {
      displayName: 'IsApproved';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    reviewerNote: {
      displayName: 'ReviewerNote';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    sourceName: {
      displayName: 'SourceName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sourceType: {
      displayName: 'SourceType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    whitelistId: {
      displayName: 'WhitelistId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Approve a new evidence source onto the whitelist, setting isApproved to true and recording the approval timestamp.
   */
  export interface Params {
    readonly approvalDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly evidenceId?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isApproved: ActionParam.PrimitiveType<'boolean'>;

    readonly reviewerNote?: ActionParam.PrimitiveType<'string'> | null;

    readonly sourceName: ActionParam.PrimitiveType<'string'>;

    readonly sourceType: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly whitelistId: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Approve a new evidence source onto the whitelist, setting isApproved to true and recording the approval timestamp.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: approveSourceWhitelist.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<approveSourceWhitelist.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Approve a new evidence source onto the whitelist, setting isApproved to true and recording the approval timestamp.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [approvalDate]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} [evidenceId]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isApproved
 * @param {ActionParam.PrimitiveType<"string">} [reviewerNote]
 * @param {ActionParam.PrimitiveType<"string">} sourceName
 * @param {ActionParam.PrimitiveType<"string">} sourceType
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} whitelistId
 */
export interface approveSourceWhitelist extends ActionDefinition<approveSourceWhitelist.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'approveSourceWhitelist';
    description: 'Approve a new evidence source onto the whitelist, setting isApproved to true and recording the approval timestamp.';
    displayName: 'Approve Source Whitelist';
    modifiedEntities: {
      SourceWhitelistEntry: {
        created: true;
        modified: false;
      };
    };
    parameters: approveSourceWhitelist.ParamsDefinition;
    rid: 'ri.action.approve-source-whitelist';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'approve-source-whitelist';

    signatures: approveSourceWhitelist.Signatures;
  };
  apiName: 'approveSourceWhitelist';
  type: 'action';
  unsanitizedApiName: 'approve-source-whitelist';
  osdkMetadata: typeof $osdkMetadata;
}

export const approveSourceWhitelist: approveSourceWhitelist = {
  apiName: 'approveSourceWhitelist',
  type: 'action',
  unsanitizedApiName: 'approve-source-whitelist',
  osdkMetadata: $osdkMetadata,
};
