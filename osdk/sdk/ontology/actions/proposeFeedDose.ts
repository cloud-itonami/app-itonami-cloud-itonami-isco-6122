import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace proposeFeedDose {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    dispenseTimestamp: {
      displayName: 'DispenseTimestamp';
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
    governanceApproved: {
      displayName: 'GovernanceApproved';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    proposedDoseGrams: {
      displayName: 'ProposedDoseGrams';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    robotOperatorId: {
      displayName: 'RobotOperatorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    targetBirdCount: {
      displayName: 'TargetBirdCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Creates a proposed feed dispensing record that is validated against the coop's per-bird ceiling before governor review.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly dispenseTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceApproved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly proposedDoseGrams: ActionParam.PrimitiveType<'double'>;

    readonly robotOperatorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly targetBirdCount: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a proposed feed dispensing record that is validated against the coop's per-bird ceiling before governor review.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: proposeFeedDose.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<proposeFeedDose.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a proposed feed dispensing record that is validated against the coop's per-bird ceiling before governor review.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} dispenseTimestamp
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"boolean">} [governanceApproved]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} proposedDoseGrams
 * @param {ActionParam.PrimitiveType<"string">} [robotOperatorId]
 * @param {ActionParam.PrimitiveType<"integer">} targetBirdCount
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface proposeFeedDose extends ActionDefinition<proposeFeedDose.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'proposeFeedDose';
    description: "Creates a proposed feed dispensing record that is validated against the coop's per-bird ceiling before governor review.";
    displayName: 'Propose Feed Dose';
    modifiedEntities: {
      FeedDispenseRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: proposeFeedDose.ParamsDefinition;
    rid: 'ri.action.propose-feed-dose';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'propose-feed-dose';

    signatures: proposeFeedDose.Signatures;
  };
  apiName: 'proposeFeedDose';
  type: 'action';
  unsanitizedApiName: 'propose-feed-dose';
  osdkMetadata: typeof $osdkMetadata;
}

export const proposeFeedDose: proposeFeedDose = {
  apiName: 'proposeFeedDose',
  type: 'action',
  unsanitizedApiName: 'propose-feed-dose',
  osdkMetadata: $osdkMetadata,
};
