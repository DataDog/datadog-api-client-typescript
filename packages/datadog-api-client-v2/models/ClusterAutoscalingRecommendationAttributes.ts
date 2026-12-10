/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { ClusterAutoscalingRecommendationAllocation } from "./ClusterAutoscalingRecommendationAllocation";
import { ClusterAutoscalingRecommendationResources } from "./ClusterAutoscalingRecommendationResources";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * The recommended and current capacity for one node pool.
 */
export class ClusterAutoscalingRecommendationAttributes {
  /**
   * The instance type allocations in the recommendation.
   */
  "allocations": Array<ClusterAutoscalingRecommendationAllocation>;
  /**
   * The cloud provider of the cluster.
   */
  "cloudProvider": string;
  /**
   * The Kubernetes cluster ID.
   */
  "clusterId": string;
  /**
   * The Kubernetes cluster name.
   */
  "clusterName": string;
  /**
   * Cost, utilization, and capacity values for a node pool configuration.
   */
  "current": ClusterAutoscalingRecommendationResources;
  /**
   * The recommended node pool name.
   */
  "nodepool": string;
  /**
   * A Karpenter `karpenter.sh/v1` NodePool manifest encoded as JSON. The top-level `metadata` of the NodePool includes the recommendation version.
   */
  "nodepoolSpec": string;
  /**
   * The parent node pool name, when this recommendation was derived from another node pool.
   */
  "parentNodepool"?: string;
  /**
   * Cost, utilization, and capacity values for a node pool configuration.
   */
  "recommended": ClusterAutoscalingRecommendationResources;
  /**
   * The cloud region of the cluster.
   */
  "region": string;
  /**
   * The cloud availability zones used by the node pool.
   */
  "zones": Array<string>;

  /**
   * A container for additional, undeclared properties.
   * This is a holder for any undeclared properties as specified with
   * the 'additionalProperties' keyword in the OAS document.
   */
  "additionalProperties"?: { [key: string]: any };

  /**
   * @ignore
   */
  "_unparsed"?: boolean;

  /**
   * @ignore
   */
  static readonly attributeTypeMap: AttributeTypeMap = {
    allocations: {
      baseName: "allocations",
      type: "Array<ClusterAutoscalingRecommendationAllocation>",
      required: true,
    },
    cloudProvider: {
      baseName: "cloud_provider",
      type: "string",
      required: true,
    },
    clusterId: {
      baseName: "cluster_id",
      type: "string",
      required: true,
    },
    clusterName: {
      baseName: "cluster_name",
      type: "string",
      required: true,
    },
    current: {
      baseName: "current",
      type: "ClusterAutoscalingRecommendationResources",
      required: true,
    },
    nodepool: {
      baseName: "nodepool",
      type: "string",
      required: true,
    },
    nodepoolSpec: {
      baseName: "nodepool_spec",
      type: "string",
      required: true,
    },
    parentNodepool: {
      baseName: "parent_nodepool",
      type: "string",
    },
    recommended: {
      baseName: "recommended",
      type: "ClusterAutoscalingRecommendationResources",
      required: true,
    },
    region: {
      baseName: "region",
      type: "string",
      required: true,
    },
    zones: {
      baseName: "zones",
      type: "Array<string>",
      required: true,
    },
    additionalProperties: {
      baseName: "additionalProperties",
      type: "{ [key: string]: any; }",
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return ClusterAutoscalingRecommendationAttributes.attributeTypeMap;
  }

  public constructor() {}
}
