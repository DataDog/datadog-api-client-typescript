/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Process Query Definition.
 */
export class ProcessQueryDefinition {
  /**
   * Filter by.
   */
  "filterBy"?: Array<string>;
  /**
   * Is normalized cpu.
   */
  "isNormalizedCpu"?: boolean;
  /**
   * Limit.
   */
  "limit": number;
  /**
   * Metric.
   */
  "metric": string;
  /**
   * Query filter.
   */
  "queryFilter"?: string;
  /**
   * Search by.
   */
  "searchBy"?: string;

  /**
   * @ignore
   */
  "_unparsed"?: boolean;

  /**
   * @ignore
   */
  static readonly attributeTypeMap: AttributeTypeMap = {
    filterBy: {
      baseName: "filter_by",
      type: "Array<string>",
    },
    isNormalizedCpu: {
      baseName: "is_normalized_cpu",
      type: "boolean",
    },
    limit: {
      baseName: "limit",
      type: "number",
      required: true,
      format: "double",
    },
    metric: {
      baseName: "metric",
      type: "string",
      required: true,
    },
    queryFilter: {
      baseName: "query_filter",
      type: "string",
    },
    searchBy: {
      baseName: "search_by",
      type: "string",
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return ProcessQueryDefinition.attributeTypeMap;
  }

  public constructor() {}
}
