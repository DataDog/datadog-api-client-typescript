/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { GpuBenchmarkLocationType } from "./GpuBenchmarkLocationType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Where runs execute. Part of the run definition.
 */
export class GpuBenchmarkLocation {
  /**
   * The cluster's ID in Datadog's Kubernetes orchestrator data. Required when the type is `cluster`, and not allowed otherwise.
   */
  "orchClusterId"?: string;
  /**
   * Where runs execute: `datadog` sends traffic from Datadog's infrastructure to a public endpoint; `cluster` runs a Kubernetes Job in your cluster, through the Private Action Runner of its Cluster Agent.
   */
  "type": GpuBenchmarkLocationType;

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
    orchClusterId: {
      baseName: "orch_cluster_id",
      type: "string",
      format: "uuid",
    },
    type: {
      baseName: "type",
      type: "GpuBenchmarkLocationType",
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
    return GpuBenchmarkLocation.attributeTypeMap;
  }

  public constructor() {}
}
