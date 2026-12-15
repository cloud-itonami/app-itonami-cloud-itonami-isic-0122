export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-0122" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-012-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.orchardoperationscoordination" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic0122" as const;
export const ONTOLOGY_DISPLAY_NAME = "Orchard Operations Coordination" as const;
export const ONTOLOGY_SUMMARY = "Ontology for tropical and subtropical fruit orchard operations including block management, field operations, supply procurement, and governor-gated decision governance under ISIC Rev. 4 0122." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/orchard-operations-coordination-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "OrchardBlock": "blockId",
  "FieldOperation": "operationId",
  "SupplyProcurement": "procurementId",
  "GovernorDecision": "decisionId",
  "AuditLedgerEntry": "ledgerEntryId",
  "RobotTaskAssignment": "assignmentId"
} as const;
export const ACTION_BINDINGS = {
  "register-orchard-block": {
    "objectType": "OrchardBlock",
    "primaryKey": "blockId"
  },
  "schedule-field-operation": {
    "objectType": "FieldOperation",
    "primaryKey": "operationId"
  },
  "approve-governor-decision": {
    "objectType": "GovernorDecision",
    "primaryKey": "decisionId"
  },
  "record-supply-procurement": {
    "objectType": "SupplyProcurement",
    "primaryKey": "procurementId"
  },
  "assign-robot-task": {
    "objectType": "RobotTaskAssignment",
    "primaryKey": "assignmentId"
  },
  "append-audit-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "ledgerEntryId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
