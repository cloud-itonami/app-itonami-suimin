import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace activateReferralPathway {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    institutionType: {
      displayName: 'InstitutionType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    pathwayId: {
      displayName: 'PathwayId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    regionCode: {
      displayName: 'RegionCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    routingPriority: {
      displayName: 'RoutingPriority';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    targetDisorderCode: {
      displayName: 'TargetDisorderCode';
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
  };

  /**
   * Activate a referral pathway for a specific sleep disorder and region, making it available for routing.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly institutionType: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly pathwayId: ActionParam.PrimitiveType<'string'>;

    readonly regionCode: ActionParam.PrimitiveType<'string'>;

    readonly routingPriority?: ActionParam.PrimitiveType<'integer'> | null;

    readonly targetDisorderCode: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Activate a referral pathway for a specific sleep disorder and region, making it available for routing.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: activateReferralPathway.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<activateReferralPathway.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Activate a referral pathway for a specific sleep disorder and region, making it available for routing.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} institutionType
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"string">} pathwayId
 * @param {ActionParam.PrimitiveType<"string">} regionCode
 * @param {ActionParam.PrimitiveType<"integer">} [routingPriority]
 * @param {ActionParam.PrimitiveType<"string">} targetDisorderCode
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface activateReferralPathway extends ActionDefinition<activateReferralPathway.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'activateReferralPathway';
    description: 'Activate a referral pathway for a specific sleep disorder and region, making it available for routing.';
    displayName: 'Activate Referral Pathway';
    modifiedEntities: {
      ReferralPathway: {
        created: true;
        modified: false;
      };
    };
    parameters: activateReferralPathway.ParamsDefinition;
    rid: 'ri.action.activate-referral-pathway';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'activate-referral-pathway';

    signatures: activateReferralPathway.Signatures;
  };
  apiName: 'activateReferralPathway';
  type: 'action';
  unsanitizedApiName: 'activate-referral-pathway';
  osdkMetadata: typeof $osdkMetadata;
}

export const activateReferralPathway: activateReferralPathway = {
  apiName: 'activateReferralPathway',
  type: 'action',
  unsanitizedApiName: 'activate-referral-pathway',
  osdkMetadata: $osdkMetadata,
};
