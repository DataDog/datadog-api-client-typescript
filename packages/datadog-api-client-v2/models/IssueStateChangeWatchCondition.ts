/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { IssueStateChangeWatchConditionKind } from "./IssueStateChangeWatchConditionKind";

import { AttributeTypeMap, Int64 } from "../../datadog-api-client-common/util";

/**
 * A leaf condition of the watch that was met. Met conditions inside `ANY` and `ALL` are listed flat,
 * and a composite that was not met contributes none of its conditions.
 */
export class IssueStateChangeWatchCondition {
  /**
   * Timestamp when the `ELAPSED_TIME` condition was met.
   */
  "deadline"?: Date;
  /**
   * Time that must elapse for the condition to be met, as a Go duration string.
   */
  "duration"?: string;
  /**
   * Kind of the watch condition that was met.
   */
  "kind": IssueStateChangeWatchConditionKind;
  /**
   * Count observed when the condition was met, in the same unit as `threshold`.
   */
  "observedCount"?: Int64;
  /**
   * Attributes whose distinct values `CARDINALITY` counts.
   */
  "projection"?: Array<string>;
  /**
   * Number of occurrences, or of distinct values for `CARDINALITY`, that triggers the condition.
   */
  "threshold"?: Int64;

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
    deadline: {
      baseName: "deadline",
      type: "Date",
      format: "date-time",
    },
    duration: {
      baseName: "duration",
      type: "string",
    },
    kind: {
      baseName: "kind",
      type: "IssueStateChangeWatchConditionKind",
      required: true,
    },
    observedCount: {
      baseName: "observed_count",
      type: "number",
      format: "int64",
    },
    projection: {
      baseName: "projection",
      type: "Array<string>",
    },
    threshold: {
      baseName: "threshold",
      type: "number",
      format: "int64",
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
    return IssueStateChangeWatchCondition.attributeTypeMap;
  }

  public constructor() {}
}
