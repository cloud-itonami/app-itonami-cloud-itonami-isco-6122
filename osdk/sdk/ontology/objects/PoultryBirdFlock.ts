import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { PoultryCoop } from './PoultryCoop.js';
import type { PoultryHealthEvent } from './PoultryHealthEvent.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace PoultryBirdFlock {
  export type PropertyKeys =
    | 'ageCohortDays'
    | 'breedCode'
    | 'createdAt'
    | 'currentPopulation'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'lastHealthCheckTimestamp'
    | 'productionStage'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly healthEvents: PoultryHealthEvent.ObjectSet;
    readonly housingCoop: $SingleLinkAccessor<PoultryCoop>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AgeCohortDays'
     */
    readonly ageCohortDays: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'BreedCode'
     */
    readonly breedCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CurrentPopulation'
     */
    readonly currentPopulation: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastHealthCheckTimestamp'
     */
    readonly lastHealthCheckTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProductionStage'
     */
    readonly productionStage: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<PoultryBirdFlock, PoultryBirdFlock.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PoultryBirdFlock.Props = keyof PoultryBirdFlock.Props,
  > = $Osdk.Instance<PoultryBirdFlock, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PoultryBirdFlock.Props = keyof PoultryBirdFlock.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface PoultryBirdFlock extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'PoultryBirdFlock';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: PoultryBirdFlock.ObjectSet;
    props: PoultryBirdFlock.Props;
    linksType: PoultryBirdFlock.Links;
    strictProps: PoultryBirdFlock.StrictProps;
    requiredProps: 'entityId';
    apiName: 'PoultryBirdFlock';
    description: 'A group of poultry birds managed within a specific coop, tracked by breed and age cohort.';
    displayName: 'Bird Flock';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      healthEvents: $ObjectMetadata.Link<PoultryHealthEvent, true>;
      housingCoop: $ObjectMetadata.Link<PoultryCoop, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AgeCohortDays'
       */
      ageCohortDays: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'BreedCode'
       */
      breedCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CurrentPopulation'
       */
      currentPopulation: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastHealthCheckTimestamp'
       */
      lastHealthCheckTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProductionStage'
       */
      productionStage: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.PoultryBirdFlock';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const PoultryBirdFlock = {
  type: 'object',
  apiName: 'PoultryBirdFlock',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.PoultryBirdFlock',
  },
} satisfies PoultryBirdFlock & { internalDoNotUseMetadata: { rid: string } } as PoultryBirdFlock;
