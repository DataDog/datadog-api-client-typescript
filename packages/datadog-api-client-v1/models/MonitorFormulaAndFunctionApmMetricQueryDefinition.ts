/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { MonitorFormulaAndFunctionApmMetricDataSource } from "./MonitorFormulaAndFunctionApmMetricDataSource";
import { MonitorFormulaAndFunctionApmMetricOperationMode } from "./MonitorFormulaAndFunctionApmMetricOperationMode";
import { MonitorFormulaAndFunctionApmMetricSpanKind } from "./MonitorFormulaAndFunctionApmMetricSpanKind";
import { MonitorFormulaAndFunctionApmMetricStat } from "./MonitorFormulaAndFunctionApmMetricStat";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * A formula and functions APM metric query.
 */
export class MonitorFormulaAndFunctionApmMetricQueryDefinition {
  /**
   * Data source for APM metric queries.
   */
  "dataSource": MonitorFormulaAndFunctionApmMetricDataSource;
  /**
   * List of tags to group by.
   */
  "groupBy"?: Array<string>;
  /**
   * Name of the query for use in formulas.
   */
  "name": string;
  /**
   * Operation mode used for aggregate operation values.
   */
  "operationMode"?: MonitorFormulaAndFunctionApmMetricOperationMode;
  /**
   * Name of the operation on the service. Must not be set when `operation_mode` is set.
   */
  "operationName"?: string;
  /**
   * Query filter to apply to the APM metric query.
   */
  "queryFilter"?: string;
  /**
   * Hash of the resource name. Use this field to identify the resource instead of `resource_name`.
   */
  "resourceHash"?: string;
  /**
   * Name of the APM resource to query.
   */
  "resourceName"?: string;
  /**
   * Name of the APM service to query.
   */
  "service"?: string;
  /**
   * Span kind to query. Required when `operation_mode` is `union`. Must not be set when `operation_mode` is `primary`.
   */
  "spanKind"?: MonitorFormulaAndFunctionApmMetricSpanKind;
  /**
   * Statistic to compute for an APM metric query.
   */
  "stat": MonitorFormulaAndFunctionApmMetricStat;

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
    dataSource: {
      baseName: "data_source",
      type: "MonitorFormulaAndFunctionApmMetricDataSource",
      required: true,
    },
    groupBy: {
      baseName: "group_by",
      type: "Array<string>",
    },
    name: {
      baseName: "name",
      type: "string",
      required: true,
    },
    operationMode: {
      baseName: "operation_mode",
      type: "MonitorFormulaAndFunctionApmMetricOperationMode",
    },
    operationName: {
      baseName: "operation_name",
      type: "string",
    },
    queryFilter: {
      baseName: "query_filter",
      type: "string",
    },
    resourceHash: {
      baseName: "resource_hash",
      type: "string",
    },
    resourceName: {
      baseName: "resource_name",
      type: "string",
    },
    service: {
      baseName: "service",
      type: "string",
    },
    spanKind: {
      baseName: "span_kind",
      type: "MonitorFormulaAndFunctionApmMetricSpanKind",
    },
    stat: {
      baseName: "stat",
      type: "MonitorFormulaAndFunctionApmMetricStat",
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
    return MonitorFormulaAndFunctionApmMetricQueryDefinition.attributeTypeMap;
  }

  public constructor() {}
}
