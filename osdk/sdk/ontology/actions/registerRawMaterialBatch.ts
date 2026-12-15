import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerRawMaterialBatch {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    batchCode: {
      displayName: 'BatchCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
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
    ingredientName: {
      displayName: 'IngredientName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    intakeTimestamp: {
      displayName: 'IntakeTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    moisturePercent: {
      displayName: 'MoisturePercent';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    supplierId: {
      displayName: 'SupplierId';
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
    weightKg: {
      displayName: 'WeightKg';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
  };

  /**
   * Records a new raw-material intake lot at goods-receipt, capturing weight, moisture, and supplier information, and flags quarantine if lab verification is pending.
   */
  export interface Params {
    readonly batchCode: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ingredientName: ActionParam.PrimitiveType<'string'>;

    readonly intakeTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly moisturePercent?: ActionParam.PrimitiveType<'double'> | null;

    readonly supplierId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly weightKg?: ActionParam.PrimitiveType<'double'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records a new raw-material intake lot at goods-receipt, capturing weight, moisture, and supplier information, and flags quarantine if lab verification is pending.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerRawMaterialBatch.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerRawMaterialBatch.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records a new raw-material intake lot at goods-receipt, capturing weight, moisture, and supplier information, and flags quarantine if lab verification is pending.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} batchCode
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} ingredientName
 * @param {ActionParam.PrimitiveType<"timestamp">} [intakeTimestamp]
 * @param {ActionParam.PrimitiveType<"double">} [moisturePercent]
 * @param {ActionParam.PrimitiveType<"string">} supplierId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"double">} [weightKg]
 */
export interface registerRawMaterialBatch extends ActionDefinition<registerRawMaterialBatch.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerRawMaterialBatch';
    description: 'Records a new raw-material intake lot at goods-receipt, capturing weight, moisture, and supplier information, and flags quarantine if lab verification is pending.';
    displayName: 'Register Raw Material Batch';
    modifiedEntities: {
      RawMaterialBatch: {
        created: true;
        modified: false;
      };
    };
    parameters: registerRawMaterialBatch.ParamsDefinition;
    rid: 'ri.action.register-raw-material-batch';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-raw-material-batch';

    signatures: registerRawMaterialBatch.Signatures;
  };
  apiName: 'registerRawMaterialBatch';
  type: 'action';
  unsanitizedApiName: 'register-raw-material-batch';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerRawMaterialBatch: registerRawMaterialBatch = {
  apiName: 'registerRawMaterialBatch',
  type: 'action',
  unsanitizedApiName: 'register-raw-material-batch',
  osdkMetadata: $osdkMetadata,
};
