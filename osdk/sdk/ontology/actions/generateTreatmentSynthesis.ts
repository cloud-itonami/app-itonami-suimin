import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace generateTreatmentSynthesis {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    disclaimerText: {
      displayName: 'DisclaimerText';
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
    generatedAt: {
      displayName: 'GeneratedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isCurrent: {
      displayName: 'IsCurrent';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    reviewId: {
      displayName: 'ReviewId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    synthesisId: {
      displayName: 'SynthesisId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    treatmentLandscape: {
      displayName: 'TreatmentLandscape';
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
   * Create a new treatment synthesis artifact for a given sleep disorder by aggregating all whitelisted evidence records and applying GRADE grading.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly disclaimerText?: ActionParam.PrimitiveType<'string'> | null;

    readonly disorderCode: ActionParam.PrimitiveType<'string'>;

    readonly disorderName: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly generatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isCurrent?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly reviewId?: ActionParam.PrimitiveType<'string'> | null;

    readonly synthesisId: ActionParam.PrimitiveType<'string'>;

    readonly treatmentLandscape: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create a new treatment synthesis artifact for a given sleep disorder by aggregating all whitelisted evidence records and applying GRADE grading.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: generateTreatmentSynthesis.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<generateTreatmentSynthesis.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create a new treatment synthesis artifact for a given sleep disorder by aggregating all whitelisted evidence records and applying GRADE grading.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [disclaimerText]
 * @param {ActionParam.PrimitiveType<"string">} disorderCode
 * @param {ActionParam.PrimitiveType<"string">} disorderName
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} [generatedAt]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isCurrent]
 * @param {ActionParam.PrimitiveType<"string">} [reviewId]
 * @param {ActionParam.PrimitiveType<"string">} synthesisId
 * @param {ActionParam.PrimitiveType<"string">} treatmentLandscape
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface generateTreatmentSynthesis extends ActionDefinition<generateTreatmentSynthesis.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'generateTreatmentSynthesis';
    description: 'Create a new treatment synthesis artifact for a given sleep disorder by aggregating all whitelisted evidence records and applying GRADE grading.';
    displayName: 'Generate Treatment Synthesis';
    modifiedEntities: {
      TreatmentSynthesis: {
        created: true;
        modified: false;
      };
    };
    parameters: generateTreatmentSynthesis.ParamsDefinition;
    rid: 'ri.action.generate-treatment-synthesis';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'generate-treatment-synthesis';

    signatures: generateTreatmentSynthesis.Signatures;
  };
  apiName: 'generateTreatmentSynthesis';
  type: 'action';
  unsanitizedApiName: 'generate-treatment-synthesis';
  osdkMetadata: typeof $osdkMetadata;
}

export const generateTreatmentSynthesis: generateTreatmentSynthesis = {
  apiName: 'generateTreatmentSynthesis',
  type: 'action',
  unsanitizedApiName: 'generate-treatment-synthesis',
  osdkMetadata: $osdkMetadata,
};
