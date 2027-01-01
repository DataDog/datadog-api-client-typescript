/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { LogQueryDefinitionGroupBySort } from "./LogQueryDefinitionGroupBySort";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Log Query Definition Group By.
 */
export class LogQueryDefinitionGroupBy {
  /**
   * Facet or attribute name.
   */
  "facet": string;
  /**
   * Limit.
   */
  "limit"?: number;
  /**
   * Should exclude missing.
   */
  "shouldExcludeMissing"?: boolean;
  /**
   * Sort rule for legacy log query group-by.
   */
  "sort"?: LogQueryDefinitionGroupBySort;

  /**
   * @ignore
   */
  "_unparsed"?: boolean;

  /**
   * @ignore
   */
  static readonly attributeTypeMap: AttributeTypeMap = {
    facet: {
      baseName: "facet",
      type: "string",
      required: true,
    },
    limit: {
      baseName: "limit",
      type: "number",
      format: "double",
    },
    shouldExcludeMissing: {
      baseName: "should_exclude_missing",
      type: "boolean",
    },
    sort: {
      baseName: "sort",
      type: "LogQueryDefinitionGroupBySort",
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return LogQueryDefinitionGroupBy.attributeTypeMap;
  }

  public constructor() {}
}
