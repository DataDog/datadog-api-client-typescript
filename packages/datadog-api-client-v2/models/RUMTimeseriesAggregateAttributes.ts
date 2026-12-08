/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { AttributeTypeMap, Int64 } from "../../datadog-api-client-common/util";

/**
 * Aggregations for the requested session timeseries.
 */
export class RUMTimeseriesAggregateAttributes {
  /**
   * Aggregation results keyed by value column name.
   */
  "aggregations": { [key: string]: { [key: string]: number } };
  /**
   * Number of timestamps included in the aggregation window.
   */
  "count": Int64;
  /**
   * Requested timeseries name.
   */
  "name": string;
  /**
   * Stored timeseries schema (`object-v2`).
   */
  "schema": string;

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
    aggregations: {
      baseName: "aggregations",
      type: "{ [key: string]: { [key: string]: number; }; }",
      required: true,
    },
    count: {
      baseName: "count",
      type: "number",
      required: true,
      format: "int64",
    },
    name: {
      baseName: "name",
      type: "string",
      required: true,
    },
    schema: {
      baseName: "schema",
      type: "string",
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
    return RUMTimeseriesAggregateAttributes.attributeTypeMap;
  }

  public constructor() {}
}
