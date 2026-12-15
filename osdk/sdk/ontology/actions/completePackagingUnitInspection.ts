import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace completePackagingUnitInspection {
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
    filledAt: {
      displayName: 'FilledAt';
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
    metalDetectorResult: {
      displayName: 'MetalDetectorResult';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    netWeightGrams: {
      displayName: 'NetWeightGrams';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    productionRunId: {
      displayName: 'ProductionRunId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sealIntegrityScore: {
      displayName: 'SealIntegrityScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    unitSerial: {
      displayName: 'UnitSerial';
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
   * Records the metal-detector result and seal-integrity score for a sealed packaging unit, updating its inspection status.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly filledAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly metalDetectorResult?: ActionParam.PrimitiveType<'string'> | null;

    readonly netWeightGrams?: ActionParam.PrimitiveType<'double'> | null;

    readonly productionRunId: ActionParam.PrimitiveType<'string'>;

    readonly sealIntegrityScore: ActionParam.PrimitiveType<'double'>;

    readonly unitSerial: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records the metal-detector result and seal-integrity score for a sealed packaging unit, updating its inspection status.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: completePackagingUnitInspection.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<completePackagingUnitInspection.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records the metal-detector result and seal-integrity score for a sealed packaging unit, updating its inspection status.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} [filledAt]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [metalDetectorResult]
 * @param {ActionParam.PrimitiveType<"double">} [netWeightGrams]
 * @param {ActionParam.PrimitiveType<"string">} productionRunId
 * @param {ActionParam.PrimitiveType<"double">} sealIntegrityScore
 * @param {ActionParam.PrimitiveType<"string">} unitSerial
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface completePackagingUnitInspection extends ActionDefinition<completePackagingUnitInspection.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'completePackagingUnitInspection';
    description: 'Records the metal-detector result and seal-integrity score for a sealed packaging unit, updating its inspection status.';
    displayName: 'Complete Packaging Unit Inspection';
    modifiedEntities: {
      PackagingUnit: {
        created: true;
        modified: false;
      };
    };
    parameters: completePackagingUnitInspection.ParamsDefinition;
    rid: 'ri.action.complete-packaging-unit-inspection';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'complete-packaging-unit-inspection';

    signatures: completePackagingUnitInspection.Signatures;
  };
  apiName: 'completePackagingUnitInspection';
  type: 'action';
  unsanitizedApiName: 'complete-packaging-unit-inspection';
  osdkMetadata: typeof $osdkMetadata;
}

export const completePackagingUnitInspection: completePackagingUnitInspection = {
  apiName: 'completePackagingUnitInspection',
  type: 'action',
  unsanitizedApiName: 'complete-packaging-unit-inspection',
  osdkMetadata: $osdkMetadata,
};
