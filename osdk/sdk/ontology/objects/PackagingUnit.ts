import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ProductionRun } from './ProductionRun.js';
import type { LogisticsShipment } from './LogisticsShipment.js';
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

export namespace PackagingUnit {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'filledAt'
    | 'governanceStatus'
    | 'metalDetectorResult'
    | 'netWeightGrams'
    | 'productionRunId'
    | 'sealIntegrityScore'
    | 'unitSerial'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly parentShipment: $SingleLinkAccessor<LogisticsShipment>;
    readonly producedUnits: ProductionRun.ObjectSet;
  }

  export interface Props {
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
     *   display name: 'FilledAt'
     */
    readonly filledAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MetalDetectorResult'
     */
    readonly metalDetectorResult: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'NetWeightGrams'
     */
    readonly netWeightGrams: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProductionRunId'
     */
    readonly productionRunId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SealIntegrityScore'
     */
    readonly sealIntegrityScore: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UnitSerial'
     */
    readonly unitSerial: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<PackagingUnit, PackagingUnit.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PackagingUnit.Props = keyof PackagingUnit.Props,
  > = $Osdk.Instance<PackagingUnit, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PackagingUnit.Props = keyof PackagingUnit.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface PackagingUnit extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'PackagingUnit';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: PackagingUnit.ObjectSet;
    props: PackagingUnit.Props;
    linksType: PackagingUnit.Links;
    strictProps: PackagingUnit.StrictProps;
    requiredProps: 'entityId';
    apiName: 'PackagingUnit';
    description: 'An individual sealed pouch, sachet, or canister of finished product, tracked through filling, sealing, and metal-detector inspection.';
    displayName: 'Packaging Unit';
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
      parentShipment: $ObjectMetadata.Link<LogisticsShipment, false>;
      producedUnits: $ObjectMetadata.Link<ProductionRun, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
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
       *   display name: 'FilledAt'
       */
      filledAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MetalDetectorResult'
       */
      metalDetectorResult: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'NetWeightGrams'
       */
      netWeightGrams: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProductionRunId'
       */
      productionRunId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SealIntegrityScore'
       */
      sealIntegrityScore: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UnitSerial'
       */
      unitSerial: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.PackagingUnit';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const PackagingUnit = {
  type: 'object',
  apiName: 'PackagingUnit',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.PackagingUnit',
  },
} satisfies PackagingUnit & { internalDoNotUseMetadata: { rid: string } } as PackagingUnit;
