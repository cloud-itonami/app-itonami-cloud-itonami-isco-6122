import {
  defineCreateObjectAction,
  defineLink,
  defineObject,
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

// Governance shell: west-manifest gov/DomainGovernedArtifact from ./governance-core.mts (codex:awai-network-oac-wave4),
// instead of a per-repository copy.
import {
  domainGovernedArtifact,
  governedInterfaceMapping,
  sptEgressPermitted,
  sptExecutionMode,
  sptGovernanceStatus,
  sptValidationDigest,
} from "./governance-core.mts";

export { domainGovernedArtifact, sptEgressPermitted, sptExecutionMode, sptGovernanceStatus, sptValidationDigest };

const interfaceMapping = governedInterfaceMapping;

export const objPoultryCoop = defineObject({
  apiName: "PoultryCoop",
  displayName: "Poultry Coop",
  pluralDisplayName: "Poultry Coops",
  description: "A physical housing structure for poultry birds with registered capacity and per-bird feed ceiling.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    coopName: str(),
    registeredBirdCount: int(),
    perBirdFeedCeilingGrams: dbl(),
    lastInspectionTimestamp: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPoultryBirdFlock = defineObject({
  apiName: "PoultryBirdFlock",
  displayName: "Bird Flock",
  pluralDisplayName: "Bird Flocks",
  description: "A group of poultry birds managed within a specific coop, tracked by breed and age cohort.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    breedCode: str(),
    ageCohortDays: int(),
    currentPopulation: int(),
    productionStage: str(),
    lastHealthCheckTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFeedDispenseRecord = defineObject({
  apiName: "FeedDispenseRecord",
  displayName: "Feed Dispense Record",
  pluralDisplayName: "Feed Dispense Records",
  description: "An individual feed dispensing event logged by the coop-monitoring robot, subject to arithmetic governance.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    proposedDoseGrams: dbl(),
    targetBirdCount: int(),
    dispenseTimestamp: ts(),
    governanceApproved: bool(),
    robotOperatorId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPoultryHealthEvent = defineObject({
  apiName: "PoultryHealthEvent",
  displayName: "Poultry Health Event",
  pluralDisplayName: "Poultry Health Events",
  description: "A health incident or medication event recorded for birds, with mandatory human escalation for medication and outbreak decisions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    eventType: str(),
    affectedBirdCount: int(),
    requiresHumanSignoff: bool(),
    detectedTimestamp: ts(),
    resolutionStatus: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProductionGovernanceDecision = defineObject({
  apiName: "ProductionGovernanceDecision",
  displayName: "Production Governance Decision",
  pluralDisplayName: "Production Governance Decisions",
  description: "A governance decision produced by the PoultryProductionGovernor, gating what the coop-monitoring robot may execute.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    decisionType: str(),
    confidenceScore: dbl(),
    humanApprovalRequired: bool(),
    decidedTimestamp: ts(),
    graphState: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An immutable audit trail entry recording governance actions, robot commands, and human approvals.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actionType: str(),
    actorId: str(),
    entryTimestamp: ts(),
    ledgerHash: str(),
    isImmutable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkCoopContainsFlock = defineLink({
  apiName: "coopContainsFlock",
  one: {
    object: objPoultryCoop,
    metadata: {
      apiName: "flocks",
      displayName: "flocks",
      pluralDisplayName: "flocks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPoultryBirdFlock,
    metadata: {
      apiName: "housingCoop",
      displayName: "housingCoop",
      pluralDisplayName: "housingCoop",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFlockSubjectToHealthEvent = defineLink({
  apiName: "flockSubjectToHealthEvent",
  one: {
    object: objPoultryBirdFlock,
    metadata: {
      apiName: "healthEvents",
      displayName: "healthEvents",
      pluralDisplayName: "healthEvents",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPoultryHealthEvent,
    metadata: {
      apiName: "affectedFlock",
      displayName: "affectedFlock",
      pluralDisplayName: "affectedFlock",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFeedRecordGovernedByDecision = defineLink({
  apiName: "feedRecordGovernedByDecision",
  one: {
    object: objFeedDispenseRecord,
    metadata: {
      apiName: "governanceDecisions",
      displayName: "governanceDecisions",
      pluralDisplayName: "governanceDecisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProductionGovernanceDecision,
    metadata: {
      apiName: "governedRecord",
      displayName: "governedRecord",
      pluralDisplayName: "governedRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDecisionLoggedInAudit = defineLink({
  apiName: "decisionLoggedInAudit",
  one: {
    object: objProductionGovernanceDecision,
    metadata: {
      apiName: "auditEntries",
      displayName: "auditEntries",
      pluralDisplayName: "auditEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "sourceDecision",
      displayName: "sourceDecision",
      pluralDisplayName: "sourceDecision",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCoopGeneratesFeedRecord = defineLink({
  apiName: "coopGeneratesFeedRecord",
  one: {
    object: objPoultryCoop,
    metadata: {
      apiName: "feedRecords",
      displayName: "feedRecords",
      pluralDisplayName: "feedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFeedDispenseRecord,
    metadata: {
      apiName: "originatingCoop",
      displayName: "originatingCoop",
      pluralDisplayName: "originatingCoop",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterNewCoop = defineCreateObjectAction({
  objectType: objPoultryCoop,
  apiName: "register-new-coop",
  displayName: "Register New Coop",
  description: "Registers a new poultry coop with bird capacity and per-bird feed ceiling, initializing the governance pipeline.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    coopName: reqStr(),
    registeredBirdCount: reqInt(),
    perBirdFeedCeilingGrams: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionProposeFeedDose = defineCreateObjectAction({
  objectType: objFeedDispenseRecord,
  apiName: "propose-feed-dose",
  displayName: "Propose Feed Dose",
  description: "Creates a proposed feed dispensing record that is validated against the coop's per-bird ceiling before governor review.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    proposedDoseGrams: reqDbl(),
    targetBirdCount: reqInt(),
    dispenseTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEscalateHealthEvent = defineCreateObjectAction({
  objectType: objPoultryHealthEvent,
  apiName: "escalate-health-event",
  displayName: "Escalate Health Event",
  description: "Flags a health event for mandatory human sign-off, blocking automated resolution for medication or outbreak cases.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    eventType: reqStr(),
    affectedBirdCount: reqInt(),
    requiresHumanSignoff: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveGovernanceDecision = defineCreateObjectAction({
  objectType: objProductionGovernanceDecision,
  apiName: "approve-governance-decision",
  displayName: "Approve Governance Decision",
  description: "Records human approval of a governance decision, transitioning the Langgraph state from hold to commit.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    decisionType: reqStr(),
    confidenceScore: reqDbl(),
    humanApprovalRequired: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSealAuditEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "seal-audit-entry",
  displayName: "Seal Audit Entry",
  description: "Computes the cryptographic hash and marks the audit entry as immutable for tamper-evident recordkeeping.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actionType: reqStr(),
    actorId: reqStr(),
    entryTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
