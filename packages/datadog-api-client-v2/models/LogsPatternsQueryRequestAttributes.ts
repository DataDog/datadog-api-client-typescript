/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { LogsPatternsQueryOptions } from "./LogsPatternsQueryOptions";
import { LogsQueryFilter } from "./LogsQueryFilter";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Settings of the logs patterns query.
 */
export class LogsPatternsQueryRequestAttributes {
  /**
   * The search and filter query settings
   */
  "filter"?: LogsQueryFilter;
  /**
   * Log attributes whose values split the patterns into separate groups.
   * Defaults to `["service", "status"]` when omitted. With an empty array, the patterns
   * are not grouped.
   */
  "groupBy"?: Array<string>;
  /**
   * Options that control how the patterns are computed.
   */
  "options"?: LogsPatternsQueryOptions;
  /**
   * Log attribute whose text is grouped into patterns.
   */
  "patternField"?: string;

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
    filter: {
      baseName: "filter",
      type: "LogsQueryFilter",
    },
    groupBy: {
      baseName: "group_by",
      type: "Array<string>",
    },
    options: {
      baseName: "options",
      type: "LogsPatternsQueryOptions",
    },
    patternField: {
      baseName: "pattern_field",
      type: "string",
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
    return LogsPatternsQueryRequestAttributes.attributeTypeMap;
  }

  public constructor() {}
}
