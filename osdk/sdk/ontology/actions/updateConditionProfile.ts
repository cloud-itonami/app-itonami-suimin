import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace updateConditionProfile {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    diagnosticCriteria: {
      displayName: 'DiagnosticCriteria';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    disorderCode: {
      displayName: 'DisorderCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    disorderName: {
      displayName: 'DisorderName';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    lastUpdated: {
      displayName: 'LastUpdated';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    pathwayId: {
      displayName: 'PathwayId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    profileId: {
      displayName: 'ProfileId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    symptomList: {
      displayName: 'SymptomList';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    synthesisId: {
      displayName: 'SynthesisId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    treatmentRelevant: {
      displayName: 'TreatmentRelevant';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
   * Update a condition profile with new diagnostic criteria references or symptom information from authoritative sources.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly diagnosticCriteria?: ActionParam.PrimitiveType<'string'> | null;

    readonly disorderCode: ActionParam.PrimitiveType<'string'>;

    readonly disorderName: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastUpdated?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly pathwayId?: ActionParam.PrimitiveType<'string'> | null;

    readonly profileId: ActionParam.PrimitiveType<'string'>;

    readonly symptomList: ActionParam.PrimitiveType<'string'>;

    readonly synthesisId?: ActionParam.PrimitiveType<'string'> | null;

    readonly treatmentRelevant?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Update a condition profile with new diagnostic criteria references or symptom information from authoritative sources.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: updateConditionProfile.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<updateConditionProfile.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Update a condition profile with new diagnostic criteria references or symptom information from authoritative sources.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [diagnosticCriteria]
 * @param {ActionParam.PrimitiveType<"string">} disorderCode
 * @param {ActionParam.PrimitiveType<"string">} disorderName
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastUpdated]
 * @param {ActionParam.PrimitiveType<"string">} [pathwayId]
 * @param {ActionParam.PrimitiveType<"string">} profileId
 * @param {ActionParam.PrimitiveType<"string">} symptomList
 * @param {ActionParam.PrimitiveType<"string">} [synthesisId]
 * @param {ActionParam.PrimitiveType<"boolean">} [treatmentRelevant]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface updateConditionProfile extends ActionDefinition<updateConditionProfile.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'updateConditionProfile';
    description: 'Update a condition profile with new diagnostic criteria references or symptom information from authoritative sources.';
    displayName: 'Update Condition Profile';
    modifiedEntities: {
      ConditionProfile: {
        created: true;
        modified: false;
      };
    };
    parameters: updateConditionProfile.ParamsDefinition;
    rid: 'ri.action.update-condition-profile';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'update-condition-profile';

    signatures: updateConditionProfile.Signatures;
  };
  apiName: 'updateConditionProfile';
  type: 'action';
  unsanitizedApiName: 'update-condition-profile';
  osdkMetadata: typeof $osdkMetadata;
}

export const updateConditionProfile: updateConditionProfile = {
  apiName: 'updateConditionProfile',
  type: 'action',
  unsanitizedApiName: 'update-condition-profile',
  osdkMetadata: $osdkMetadata,
};
