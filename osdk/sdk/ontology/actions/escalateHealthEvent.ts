import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace escalateHealthEvent {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    affectedBirdCount: {
      displayName: 'AffectedBirdCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    detectedTimestamp: {
      displayName: 'DetectedTimestamp';
      multiplicity: false;
      nullable: true;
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
    eventType: {
      displayName: 'EventType';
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
    requiresHumanSignoff: {
      displayName: 'RequiresHumanSignoff';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    resolutionStatus: {
      displayName: 'ResolutionStatus';
      multiplicity: false;
      nullable: true;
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
   * Flags a health event for mandatory human sign-off, blocking automated resolution for medication or outbreak cases.
   */
  export interface Params {
    readonly affectedBirdCount: ActionParam.PrimitiveType<'integer'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly detectedTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly eventType: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly requiresHumanSignoff: ActionParam.PrimitiveType<'boolean'>;

    readonly resolutionStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Flags a health event for mandatory human sign-off, blocking automated resolution for medication or outbreak cases.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: escalateHealthEvent.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<escalateHealthEvent.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Flags a health event for mandatory human sign-off, blocking automated resolution for medication or outbreak cases.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} affectedBirdCount
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [detectedTimestamp]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} eventType
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} requiresHumanSignoff
 * @param {ActionParam.PrimitiveType<"string">} [resolutionStatus]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface escalateHealthEvent extends ActionDefinition<escalateHealthEvent.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'escalateHealthEvent';
    description: 'Flags a health event for mandatory human sign-off, blocking automated resolution for medication or outbreak cases.';
    displayName: 'Escalate Health Event';
    modifiedEntities: {
      PoultryHealthEvent: {
        created: true;
        modified: false;
      };
    };
    parameters: escalateHealthEvent.ParamsDefinition;
    rid: 'ri.action.escalate-health-event';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'escalate-health-event';

    signatures: escalateHealthEvent.Signatures;
  };
  apiName: 'escalateHealthEvent';
  type: 'action';
  unsanitizedApiName: 'escalate-health-event';
  osdkMetadata: typeof $osdkMetadata;
}

export const escalateHealthEvent: escalateHealthEvent = {
  apiName: 'escalateHealthEvent',
  type: 'action',
  unsanitizedApiName: 'escalate-health-event',
  osdkMetadata: $osdkMetadata,
};
