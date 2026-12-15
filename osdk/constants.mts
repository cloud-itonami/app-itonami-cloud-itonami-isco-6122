export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-6122" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-612-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.poultryproductionisco6122" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco6122" as const;
export const ONTOLOGY_DISPLAY_NAME = "Poultry Production Governance Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for independent poultry operations covering coop management, feed dispensing, bird health, and production governance under ISCO-08 code 6122." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/poultry-production-isco-6122-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "PoultryCoop": "entityId",
  "PoultryBirdFlock": "entityId",
  "FeedDispenseRecord": "entityId",
  "PoultryHealthEvent": "entityId",
  "ProductionGovernanceDecision": "entityId",
  "AuditLedgerEntry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-new-coop": {
    "objectType": "PoultryCoop",
    "primaryKey": "entityId"
  },
  "propose-feed-dose": {
    "objectType": "FeedDispenseRecord",
    "primaryKey": "entityId"
  },
  "escalate-health-event": {
    "objectType": "PoultryHealthEvent",
    "primaryKey": "entityId"
  },
  "approve-governance-decision": {
    "objectType": "ProductionGovernanceDecision",
    "primaryKey": "entityId"
  },
  "seal-audit-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
