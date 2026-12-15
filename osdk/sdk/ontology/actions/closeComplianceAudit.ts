import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace closeComplianceAudit {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    auditId: {
      displayName: 'AuditId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    auditorBadgeId: {
      displayName: 'AuditorBadgeId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    auditTimestamp: {
      displayName: 'AuditTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    auditType: {
      displayName: 'AuditType';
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
    findingCount: {
      displayName: 'FindingCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isResolved: {
      displayName: 'IsResolved';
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
   * Marks all findings in a compliance audit record as resolved, finalizing the audit entry in the append-only ledger.
   */
  export interface Params {
    readonly auditId: ActionParam.PrimitiveType<'string'>;

    readonly auditorBadgeId: ActionParam.PrimitiveType<'string'>;

    readonly auditTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly auditType: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly findingCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isResolved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks all findings in a compliance audit record as resolved, finalizing the audit entry in the append-only ledger.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: closeComplianceAudit.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<closeComplianceAudit.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks all findings in a compliance audit record as resolved, finalizing the audit entry in the append-only ledger.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} auditId
 * @param {ActionParam.PrimitiveType<"string">} auditorBadgeId
 * @param {ActionParam.PrimitiveType<"timestamp">} [auditTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} auditType
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"integer">} [findingCount]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isResolved]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface closeComplianceAudit extends ActionDefinition<closeComplianceAudit.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'closeComplianceAudit';
    description: 'Marks all findings in a compliance audit record as resolved, finalizing the audit entry in the append-only ledger.';
    displayName: 'Close Compliance Audit';
    modifiedEntities: {
      ComplianceAuditRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: closeComplianceAudit.ParamsDefinition;
    rid: 'ri.action.close-compliance-audit';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'close-compliance-audit';

    signatures: closeComplianceAudit.Signatures;
  };
  apiName: 'closeComplianceAudit';
  type: 'action';
  unsanitizedApiName: 'close-compliance-audit';
  osdkMetadata: typeof $osdkMetadata;
}

export const closeComplianceAudit: closeComplianceAudit = {
  apiName: 'closeComplianceAudit',
  type: 'action',
  unsanitizedApiName: 'close-compliance-audit',
  osdkMetadata: $osdkMetadata,
};
