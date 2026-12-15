import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-1079 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objRawMaterialBatch = defineObject({
  apiName: "RawMaterialBatch",
  displayName: "Raw Material Batch",
  pluralDisplayName: "Raw Material Batchs",
  description: "A single intake lot of a dry ingredient (spice, salt, maltodextrin, yeast extract, etc.) received at the plant and tracked through the supply chain.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    batchCode: str(),
    ingredientName: str(),
    supplierId: str(),
    intakeTimestamp: ts(),
    weightKg: dbl(),
    moisturePercent: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFormulaDefinition = defineObject({
  apiName: "FormulaDefinition",
  displayName: "Formula Definition",
  pluralDisplayName: "Formula Definitions",
  description: "A versioned recipe specifying ingredient ratios, tolerances, and process parameters for a particular seasoning or soup-mix product.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    formulaCode: str(),
    productName: str(),
    version: int(),
    targetBatchSizeKg: dbl(),
    blendDurationSeconds: int(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProductionRun = defineObject({
  apiName: "ProductionRun",
  displayName: "Production Run",
  pluralDisplayName: "Production Runs",
  description: "A single execution of a formula on the blending and packaging line, tracking material consumption, yield, and process telemetry.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    runId: str(),
    formulaCode: str(),
    startedAt: ts(),
    completedAt: ts(),
    yieldPercent: dbl(),
    wasteKg: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPackagingUnit = defineObject({
  apiName: "PackagingUnit",
  displayName: "Packaging Unit",
  pluralDisplayName: "Packaging Units",
  description: "An individual sealed pouch, sachet, or canister of finished product, tracked through filling, sealing, and metal-detector inspection.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    unitSerial: str(),
    productionRunId: str(),
    sealIntegrityScore: dbl(),
    metalDetectorResult: str(),
    filledAt: ts(),
    netWeightGrams: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceAuditRecord = defineObject({
  apiName: "ComplianceAuditRecord",
  displayName: "Compliance Audit Record",
  pluralDisplayName: "Compliance Audit Records",
  description: "An append-only audit entry documenting a food-safety or regulatory compliance check against the applicable standard.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    auditId: str(),
    auditType: str(),
    auditorBadgeId: str(),
    auditTimestamp: ts(),
    findingCount: int(),
    isResolved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLogisticsShipment = defineObject({
  apiName: "LogisticsShipment",
  displayName: "Logistics Shipment",
  pluralDisplayName: "Logistics Shipments",
  description: "A shipment of finished goods dispatched from the plant to a distribution center or retail partner.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    shipmentId: str(),
    carrierName: str(),
    dispatchedAt: ts(),
    estimatedDeliveryDate: ts(),
    totalUnits: int(),
    isDelivered: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkFormulaConsumesRawMaterial = defineLink({
  apiName: "formulaConsumesRawMaterial",
  one: {
    object: objFormulaDefinition,
    metadata: {
      apiName: "consumedBatches",
      displayName: "consumedBatches",
      pluralDisplayName: "consumedBatches",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRawMaterialBatch,
    metadata: {
      apiName: "consumingFormulas",
      displayName: "consumingFormulas",
      pluralDisplayName: "consumingFormulas",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProductionRunExecutesFormula = defineLink({
  apiName: "productionRunExecutesFormula",
  one: {
    object: objProductionRun,
    metadata: {
      apiName: "executedFormulas",
      displayName: "executedFormulas",
      pluralDisplayName: "executedFormulas",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFormulaDefinition,
    metadata: {
      apiName: "productionRuns",
      displayName: "productionRuns",
      pluralDisplayName: "productionRuns",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPackagingUnitBelongsToRun = defineLink({
  apiName: "packagingUnitBelongsToRun",
  one: {
    object: objPackagingUnit,
    metadata: {
      apiName: "producedUnits",
      displayName: "producedUnits",
      pluralDisplayName: "producedUnits",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProductionRun,
    metadata: {
      apiName: "parentRun",
      displayName: "parentRun",
      pluralDisplayName: "parentRun",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkComplianceAuditCoversRun = defineLink({
  apiName: "complianceAuditCoversRun",
  one: {
    object: objComplianceAuditRecord,
    metadata: {
      apiName: "auditedRuns",
      displayName: "auditedRuns",
      pluralDisplayName: "auditedRuns",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProductionRun,
    metadata: {
      apiName: "auditRecords",
      displayName: "auditRecords",
      pluralDisplayName: "auditRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkLogisticsShipmentContainsUnits = defineLink({
  apiName: "logisticsShipmentContainsUnits",
  one: {
    object: objLogisticsShipment,
    metadata: {
      apiName: "shippedUnits",
      displayName: "shippedUnits",
      pluralDisplayName: "shippedUnits",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPackagingUnit,
    metadata: {
      apiName: "parentShipment",
      displayName: "parentShipment",
      pluralDisplayName: "parentShipment",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterRawMaterialBatch = defineCreateObjectAction({
  objectType: objRawMaterialBatch,
  apiName: "register-raw-material-batch",
  displayName: "Register Raw Material Batch",
  description: "Records a new raw-material intake lot at goods-receipt, capturing weight, moisture, and supplier information, and flags quarantine if lab verification is pending.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    batchCode: reqStr(),
    ingredientName: reqStr(),
    supplierId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateFormulaVersion = defineCreateObjectAction({
  objectType: objFormulaDefinition,
  apiName: "activate-formula-version",
  displayName: "Activate Formula Version",
  description: "Promotes a specific formula version to active production status, deactivating any previously active version of the same formula code.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    formulaCode: reqStr(),
    productName: reqStr(),
    version: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionStartProductionRun = defineCreateObjectAction({
  objectType: objProductionRun,
  apiName: "start-production-run",
  displayName: "Start Production Run",
  description: "Initiates a new production run against the currently active formula, assigning an operator badge and recording the start timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    runId: reqStr(),
    formulaCode: reqStr(),
    startedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCompletePackagingUnitInspection = defineCreateObjectAction({
  objectType: objPackagingUnit,
  apiName: "complete-packaging-unit-inspection",
  displayName: "Complete Packaging Unit Inspection",
  description: "Records the metal-detector result and seal-integrity score for a sealed packaging unit, updating its inspection status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    unitSerial: reqStr(),
    productionRunId: reqStr(),
    sealIntegrityScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCloseComplianceAudit = defineCreateObjectAction({
  objectType: objComplianceAuditRecord,
  apiName: "close-compliance-audit",
  displayName: "Close Compliance Audit",
  description: "Marks all findings in a compliance audit record as resolved, finalizing the audit entry in the append-only ledger.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    auditId: reqStr(),
    auditType: reqStr(),
    auditorBadgeId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDispatchLogisticsShipment = defineCreateObjectAction({
  objectType: objLogisticsShipment,
  apiName: "dispatch-logistics-shipment",
  displayName: "Dispatch Logistics Shipment",
  description: "Creates a shipment record, assigns a carrier, and records the dispatch timestamp for a set of finished packaging units.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    shipmentId: reqStr(),
    carrierName: reqStr(),
    dispatchedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
