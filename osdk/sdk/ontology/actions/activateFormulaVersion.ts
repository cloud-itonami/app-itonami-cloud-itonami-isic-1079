import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace activateFormulaVersion {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    blendDurationSeconds: {
      displayName: 'BlendDurationSeconds';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
    formulaCode: {
      displayName: 'FormulaCode';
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    productName: {
      displayName: 'ProductName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    targetBatchSizeKg: {
      displayName: 'TargetBatchSizeKg';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
    version: {
      displayName: 'Version';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
  };

  /**
   * Promotes a specific formula version to active production status, deactivating any previously active version of the same formula code.
   */
  export interface Params {
    readonly blendDurationSeconds?: ActionParam.PrimitiveType<'integer'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly formulaCode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly productName: ActionParam.PrimitiveType<'string'>;

    readonly targetBatchSizeKg?: ActionParam.PrimitiveType<'double'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly version: ActionParam.PrimitiveType<'integer'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Promotes a specific formula version to active production status, deactivating any previously active version of the same formula code.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: activateFormulaVersion.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<activateFormulaVersion.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Promotes a specific formula version to active production status, deactivating any previously active version of the same formula code.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} [blendDurationSeconds]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} formulaCode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"string">} productName
 * @param {ActionParam.PrimitiveType<"double">} [targetBatchSizeKg]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"integer">} version
 */
export interface activateFormulaVersion extends ActionDefinition<activateFormulaVersion.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'activateFormulaVersion';
    description: 'Promotes a specific formula version to active production status, deactivating any previously active version of the same formula code.';
    displayName: 'Activate Formula Version';
    modifiedEntities: {
      FormulaDefinition: {
        created: true;
        modified: false;
      };
    };
    parameters: activateFormulaVersion.ParamsDefinition;
    rid: 'ri.action.activate-formula-version';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'activate-formula-version';

    signatures: activateFormulaVersion.Signatures;
  };
  apiName: 'activateFormulaVersion';
  type: 'action';
  unsanitizedApiName: 'activate-formula-version';
  osdkMetadata: typeof $osdkMetadata;
}

export const activateFormulaVersion: activateFormulaVersion = {
  apiName: 'activateFormulaVersion',
  type: 'action',
  unsanitizedApiName: 'activate-formula-version',
  osdkMetadata: $osdkMetadata,
};
