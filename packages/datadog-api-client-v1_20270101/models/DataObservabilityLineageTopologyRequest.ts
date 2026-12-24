/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { DataObservabilityLineageTopologyRequestRequestType } from "./DataObservabilityLineageTopologyRequestRequestType";
import { TopologyMapDataObservabilityLineageQuery } from "./TopologyMapDataObservabilityLineageQuery";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Data Observability Lineage Topology Request.
 */
export class DataObservabilityLineageTopologyRequest {
  /**
   * Topology Map Data Observability Lineage Query.
   */
  "query": TopologyMapDataObservabilityLineageQuery;
  /**
   * Request type discriminator.
   */
  "requestType": DataObservabilityLineageTopologyRequestRequestType;

  /**
   * @ignore
   */
  "_unparsed"?: boolean;

  /**
   * @ignore
   */
  static readonly attributeTypeMap: AttributeTypeMap = {
    query: {
      baseName: "query",
      type: "TopologyMapDataObservabilityLineageQuery",
      required: true,
    },
    requestType: {
      baseName: "request_type",
      type: "DataObservabilityLineageTopologyRequestRequestType",
      required: true,
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return DataObservabilityLineageTopologyRequest.attributeTypeMap;
  }

  public constructor() {}
}
