/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { AttributeTypeMap, Int64 } from "../../datadog-api-client-common/util";

/**
 * Fields of a metric SQL model property value.
 */
export class ExperimentsMetricSQLModelPropertyValueV2DTODataAttributes {
  /**
   * Number of times the value appeared in the last value discovery.
   */
  "count": Int64;
  /**
   * Read-only. The value part of the breakout column name
   * `aggregation_<AGGREGATION_SUFFIX>_<PROPERTY_SUFFIX>_<VALUE_SUFFIX>`.
   */
  "pipelineColumnSuffix": string;
  /**
   * The property value.
   */
  "value": string;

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
    count: {
      baseName: "count",
      type: "number",
      required: true,
      format: "int64",
    },
    pipelineColumnSuffix: {
      baseName: "pipeline_column_suffix",
      type: "string",
      required: true,
    },
    value: {
      baseName: "value",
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
    return ExperimentsMetricSQLModelPropertyValueV2DTODataAttributes.attributeTypeMap;
  }

  public constructor() {}
}
