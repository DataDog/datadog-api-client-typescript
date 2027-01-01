/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { LogsPatternCountEstimate } from "./LogsPatternCountEstimate";
import { LogsPatternSample } from "./LogsPatternSample";
import { LogsPatternTopIndex } from "./LogsPatternTopIndex";

import { AttributeTypeMap, Int64 } from "../../datadog-api-client-common/util";

/**
 * A pattern and the logs that match it.
 */
export class LogsPattern {
  /**
   * Number of logs extrapolated from the sample to all matching logs.
   */
  "estimatedCount"?: LogsPatternCountEstimate;
  /**
   * Estimated number of matching logs that belong to the pattern, for each time bucket.
   * Only returned when `options.scaled` is `true`.
   */
  "estimatedCountByTimeBucket"?: Array<LogsPatternCountEstimate>;
  /**
   * Timestamp of the oldest sampled log that matches the pattern.
   */
  "firstSeen": Date;
  /**
   * Values of the `group_by` attributes shared by the logs of the pattern. Empty when
   * `group_by` is an empty array.
   */
  "group": { [key: string]: string };
  /**
   * Timestamp of the most recent sampled log that matches the pattern.
   */
  "lastSeen": Date;
  /**
   * Text of the logs, with its variable parts replaced by wildcards (`*`).
   */
  "pattern": string;
  /**
   * Share of the matching logs that belong to the pattern, between 0 and 100.
   * Only returned when `options.scaled` is `true`.
   */
  "percentOfLogs"?: number;
  /**
   * Search query that matches the logs of the pattern.
   */
  "query": string;
  /**
   * Position of the pattern, starting at 1 for the most frequent one.
   */
  "rank": Int64;
  /**
   * Number of sampled logs that match the pattern.
   */
  "sampledCount": Int64;
  /**
   * Number of sampled logs that match the pattern, for each time bucket, from the oldest to
   * the most recent. See `data.attributes.time_range` for the bucket bounds.
   */
  "sampledCountByTimeBucket": Array<Int64>;
  /**
   * Sample logs that match the pattern.
   */
  "samples": Array<LogsPatternSample>;
  /**
   * Index that holds the most sampled logs of the pattern.
   */
  "topIndex"?: LogsPatternTopIndex;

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
    estimatedCount: {
      baseName: "estimated_count",
      type: "LogsPatternCountEstimate",
    },
    estimatedCountByTimeBucket: {
      baseName: "estimated_count_by_time_bucket",
      type: "Array<LogsPatternCountEstimate>",
    },
    firstSeen: {
      baseName: "first_seen",
      type: "Date",
      required: true,
      format: "date-time",
    },
    group: {
      baseName: "group",
      type: "{ [key: string]: string; }",
      required: true,
    },
    lastSeen: {
      baseName: "last_seen",
      type: "Date",
      required: true,
      format: "date-time",
    },
    pattern: {
      baseName: "pattern",
      type: "string",
      required: true,
    },
    percentOfLogs: {
      baseName: "percent_of_logs",
      type: "number",
      format: "double",
    },
    query: {
      baseName: "query",
      type: "string",
      required: true,
    },
    rank: {
      baseName: "rank",
      type: "number",
      required: true,
      format: "int64",
    },
    sampledCount: {
      baseName: "sampled_count",
      type: "number",
      required: true,
      format: "int64",
    },
    sampledCountByTimeBucket: {
      baseName: "sampled_count_by_time_bucket",
      type: "Array<number>",
      required: true,
      format: "int64",
    },
    samples: {
      baseName: "samples",
      type: "Array<LogsPatternSample>",
      required: true,
    },
    topIndex: {
      baseName: "top_index",
      type: "LogsPatternTopIndex",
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
    return LogsPattern.attributeTypeMap;
  }

  public constructor() {}
}
