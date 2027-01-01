/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { EventsCalculatedField } from "./EventsCalculatedField";
import { FormulaAndFunctionEventQueryDefinitionSearch } from "../../datadog-api-client-v1/models/FormulaAndFunctionEventQueryDefinitionSearch";
import { LogQueryDefinitionGroupBy } from "./LogQueryDefinitionGroupBy";
import { LogsQueryCompute } from "./LogsQueryCompute";
import { StorageType } from "./StorageType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Log Query Definition.
 */
export class LogQueryDefinition {
  /**
   * Calculated fields derived from event attributes.
   */
  "calculatedFields"?: Array<EventsCalculatedField>;
  /**
   * Logs Query Compute.
   */
  "compute"?: LogsQueryCompute;
  /**
   * Grouping rules for aggregating results.
   */
  "groupBy"?: Array<LogQueryDefinitionGroupBy>;
  /**
   * A coma separated-list of index names. Use "*" query all indexes at once. [Multiple Indexes](https://docs.datadoghq.com/logs/indexes/#multiple-indexes)
   */
  "index"?: string;
  /**
   * This field is mutually exclusive with `compute`.
   */
  "multiCompute"?: Array<LogsQueryCompute>;
  /**
   * Search query configuration for events-platform queries.
   */
  "search"?: FormulaAndFunctionEventQueryDefinitionSearch;
  /**
   * Storage Type.
   */
  "storage"?: StorageType;

  /**
   * @ignore
   */
  "_unparsed"?: boolean;

  /**
   * @ignore
   */
  static readonly attributeTypeMap: AttributeTypeMap = {
    calculatedFields: {
      baseName: "calculated_fields",
      type: "Array<EventsCalculatedField>",
    },
    compute: {
      baseName: "compute",
      type: "LogsQueryCompute",
    },
    groupBy: {
      baseName: "group_by",
      type: "Array<LogQueryDefinitionGroupBy>",
    },
    index: {
      baseName: "index",
      type: "string",
    },
    multiCompute: {
      baseName: "multi_compute",
      type: "Array<LogsQueryCompute>",
    },
    search: {
      baseName: "search",
      type: "FormulaAndFunctionEventQueryDefinitionSearch",
    },
    storage: {
      baseName: "storage",
      type: "StorageType",
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return LogQueryDefinition.attributeTypeMap;
  }

  public constructor() {}
}
