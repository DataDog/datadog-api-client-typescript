/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { FormulaAndFunctionEventQueryGroupBySort } from "./FormulaAndFunctionEventQueryGroupBySort";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Formula And Function Event Query Group By Fields.
 */
export class FormulaAndFunctionEventQueryGroupByFields {
  /**
   * Fields.
   */
  "fields": Array<string>;
  /**
   * Limit.
   */
  "limit"?: number;
  /**
   * Whether to exclude "N/A" groups aggregating all events which are missing the grouping facet
   */
  "shouldExcludeMissing"?: boolean;
  /**
   * Formula And Function Event Query Group By Sort.
   */
  "sort"?: FormulaAndFunctionEventQueryGroupBySort;

  /**
   * @ignore
   */
  "_unparsed"?: boolean;

  /**
   * @ignore
   */
  static readonly attributeTypeMap: AttributeTypeMap = {
    fields: {
      baseName: "fields",
      type: "Array<string>",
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
      type: "FormulaAndFunctionEventQueryGroupBySort",
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return FormulaAndFunctionEventQueryGroupByFields.attributeTypeMap;
  }

  public constructor() {}
}
