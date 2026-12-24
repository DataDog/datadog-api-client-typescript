/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { RetentionGroupByItemSort } from "./RetentionGroupByItemSort";
import { RetentionGroupByItemTarget } from "./RetentionGroupByItemTarget";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Retention Group By Item.
 */
export class RetentionGroupByItem {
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
   * Sorting configuration for the results.
   */
  "sort"?: RetentionGroupByItemSort;
  /**
   * Source.
   */
  "source"?: string;
  /**
   * Retention Group By Item Target.
   */
  "target": RetentionGroupByItemTarget;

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
      type: "RetentionGroupByItemSort",
    },
    source: {
      baseName: "source",
      type: "string",
    },
    target: {
      baseName: "target",
      type: "RetentionGroupByItemTarget",
      required: true,
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return RetentionGroupByItem.attributeTypeMap;
  }

  public constructor() {}
}
