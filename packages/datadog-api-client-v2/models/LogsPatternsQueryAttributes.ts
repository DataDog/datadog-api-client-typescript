/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { LogsPattern } from "./LogsPattern";
import { LogsPatternsQuerySampling } from "./LogsPatternsQuerySampling";
import { LogsPatternsQueryStatus } from "./LogsPatternsQueryStatus";
import { LogsPatternsQueryTimeRange } from "./LogsPatternsQueryTimeRange";

import { AttributeTypeMap, Int64 } from "../../datadog-api-client-common/util";

/**
 * Status and results of a logs patterns query.
 */
export class LogsPatternsQueryAttributes {
  /**
   * Number of logs matching the query.
   */
  "logCount"?: Int64;
  /**
   * Number of patterns found, including the ones not returned in `patterns`.
   */
  "patternCount"?: Int64;
  /**
   * Patterns, from the most to the least frequent.
   */
  "patterns"?: Array<LogsPattern>;
  /**
   * How the sample used to compute the patterns relates to all matching logs. Only returned
   * when `options.scaled` is `true`.
   */
  "sampling"?: LogsPatternsQuerySampling;
  /**
   * Execution status of the query. While it is `running`, poll the query to get more
   * complete results.
   */
  "status": LogsPatternsQueryStatus;
  /**
   * Time range of the query, with relative bounds such as `now-15m` resolved when the query
   * started. The time buckets split it into equal intervals: with `n` buckets, bucket `i`
   * (from `0`) starts at `from + i * (to - from) / n`.
   */
  "timeRange": LogsPatternsQueryTimeRange;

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
    logCount: {
      baseName: "log_count",
      type: "number",
      format: "int64",
    },
    patternCount: {
      baseName: "pattern_count",
      type: "number",
      format: "int64",
    },
    patterns: {
      baseName: "patterns",
      type: "Array<LogsPattern>",
    },
    sampling: {
      baseName: "sampling",
      type: "LogsPatternsQuerySampling",
    },
    status: {
      baseName: "status",
      type: "LogsPatternsQueryStatus",
      required: true,
    },
    timeRange: {
      baseName: "time_range",
      type: "LogsPatternsQueryTimeRange",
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
    return LogsPatternsQueryAttributes.attributeTypeMap;
  }

  public constructor() {}
}
