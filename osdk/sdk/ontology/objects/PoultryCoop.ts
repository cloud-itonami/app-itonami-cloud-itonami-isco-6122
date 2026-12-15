import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { PoultryBirdFlock } from './PoultryBirdFlock.js';
import type { FeedDispenseRecord } from './FeedDispenseRecord.js';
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

export namespace PoultryCoop {
  export type PropertyKeys =
    | 'coopName'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'isActive'
    | 'lastInspectionTimestamp'
    | 'perBirdFeedCeilingGrams'
    | 'registeredBirdCount'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly feedRecords: FeedDispenseRecord.ObjectSet;
    readonly flocks: PoultryBirdFlock.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CoopName'
     */
    readonly coopName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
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
     *   display name: 'IsActive'
     */
    readonly isActive: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastInspectionTimestamp'
     */
    readonly lastInspectionTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PerBirdFeedCeilingGrams'
     */
    readonly perBirdFeedCeilingGrams: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RegisteredBirdCount'
     */
    readonly registeredBirdCount: $PropType['integer'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<PoultryCoop, PoultryCoop.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PoultryCoop.Props = keyof PoultryCoop.Props,
  > = $Osdk.Instance<PoultryCoop, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PoultryCoop.Props = keyof PoultryCoop.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface PoultryCoop extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'PoultryCoop';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: PoultryCoop.ObjectSet;
    props: PoultryCoop.Props;
    linksType: PoultryCoop.Links;
    strictProps: PoultryCoop.StrictProps;
    requiredProps: 'entityId';
    apiName: 'PoultryCoop';
    description: 'A physical housing structure for poultry birds with registered capacity and per-bird feed ceiling.';
    displayName: 'Poultry Coop';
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
      feedRecords: $ObjectMetadata.Link<FeedDispenseRecord, true>;
      flocks: $ObjectMetadata.Link<PoultryBirdFlock, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CoopName'
       */
      coopName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'IsActive'
       */
      isActive: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastInspectionTimestamp'
       */
      lastInspectionTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PerBirdFeedCeilingGrams'
       */
      perBirdFeedCeilingGrams: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RegisteredBirdCount'
       */
      registeredBirdCount: $PropertyDef<'integer', 'nullable', 'single'>;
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
    rid: 'ri.PoultryCoop';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const PoultryCoop = {
  type: 'object',
  apiName: 'PoultryCoop',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.PoultryCoop',
  },
} satisfies PoultryCoop & { internalDoNotUseMetadata: { rid: string } } as PoultryCoop;
