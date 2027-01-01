/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { LogsPatternCountEstimateKind } from "./LogsPatternCountEstimateKind";

import { AttributeTypeMap, Int64 } from "../../datadog-api-client-common/util";

/**
 * Number of logs extrapolated from the sample to all matching logs.
 */
export class LogsPatternCountEstimate {
  /**
   * How to read an estimated count: `exact` when the count is exact, `approximate` when it
   * is about `value`, and `less_than` when it is below `value`.
   */
  "kind": LogsPatternCountEstimateKind;
  /**
   * Estimated count. Use `kind` to determine how to interpret it.
   */
  "value": Int64;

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
    kind: {
      baseName: "kind",
      type: "LogsPatternCountEstimateKind",
      required: true,
    },
    value: {
      baseName: "value",
      type: "number",
      required: true,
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
    return LogsPatternCountEstimate.attributeTypeMap;
  }

  public constructor() {}
}
