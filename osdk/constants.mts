export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-1079" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-107-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.seasoningopsisic1079" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic1079" as const;
export const ONTOLOGY_DISPLAY_NAME = "SeasoningOps ISIC-1079 Manufacturing Coordination" as const;
export const ONTOLOGY_SUMMARY = "Ontology for autonomous, compliant coordination of dry-mix seasoning and soup-mix plant operations under ISIC Rev. 5 code 1079, covering raw-material intake through formula weighing, blending, packagi" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/seasoningops-isic-1079-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "RawMaterialBatch": "entityId",
  "FormulaDefinition": "entityId",
  "ProductionRun": "entityId",
  "PackagingUnit": "entityId",
  "ComplianceAuditRecord": "entityId",
  "LogisticsShipment": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-raw-material-batch": {
    "objectType": "RawMaterialBatch",
    "primaryKey": "entityId"
  },
  "activate-formula-version": {
    "objectType": "FormulaDefinition",
    "primaryKey": "entityId"
  },
  "start-production-run": {
    "objectType": "ProductionRun",
    "primaryKey": "entityId"
  },
  "complete-packaging-unit-inspection": {
    "objectType": "PackagingUnit",
    "primaryKey": "entityId"
  },
  "close-compliance-audit": {
    "objectType": "ComplianceAuditRecord",
    "primaryKey": "entityId"
  },
  "dispatch-logistics-shipment": {
    "objectType": "LogisticsShipment",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
