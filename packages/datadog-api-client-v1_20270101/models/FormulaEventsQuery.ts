/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { EventsCalculatedField } from "./EventsCalculatedField";
import { EventsDataExtraction } from "./EventsDataExtraction";
import { FormulaAndFunctionEventQueryDefinitionCompute } from "./FormulaAndFunctionEventQueryDefinitionCompute";
import { FormulaAndFunctionEventQueryDefinitionSearch } from "../../datadog-api-client-v1/models/FormulaAndFunctionEventQueryDefinitionSearch";
import { FormulaAndFunctionEventQueryGroupByConfig } from "./FormulaAndFunctionEventQueryGroupByConfig";
import { FormulaAndFunctionEventsDataSource } from "./FormulaAndFunctionEventsDataSource";
import { FormulaSemanticMode } from "./FormulaSemanticMode";
import { StorageType } from "./StorageType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Formula Events Query.
 */
export class FormulaEventsQuery {
  /**
   * Calculated fields derived from event attributes.
   */
  "calculatedFields"?: Array<EventsCalculatedField>;
  /**
   * Formula And Function Event Query Definition Compute.
   */
  "compute": FormulaAndFunctionEventQueryDefinitionCompute;
  /**
   * UUIDs of orgs to query, used when querying a different org than the one doing the querying (cross-org queries)
   */
  "crossOrgUuids"?: Array<string>;
  /**
   * Formula And Function Events Data Source.
   */
  "dataSource": FormulaAndFunctionEventsDataSource;
  /**
   * Extractions.
   */
  "extractions"?: Array<EventsDataExtraction>;
  /**
   * Formula And Function Event Query Group By Config.
   */
  "groupBy"?: FormulaAndFunctionEventQueryGroupByConfig;
  /**
   * An array of index names to query in the stream. Omit or use `[]` to query all indexes at once.
   */
  "indexes"?: Array<string>;
  /**
   * Name of the query for use in formulas.
   */
  "name": string;
  /**
   * Search query configuration for events-platform queries.
   */
  "search"?: FormulaAndFunctionEventQueryDefinitionSearch;
  /**
   * Semantic mode for metrics queries.
   * - `native`: Only include data matching the metric name specified in the query.
   * - `combined`: Include data for the named metric as well as equivalent metrics from other naming schemes (such as OpenTelemetry).
   */
  "semanticMode"?: FormulaSemanticMode;
  /**
   * Storage Type.
   */
  "storage"?: StorageType;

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
    calculatedFields: {
      baseName: "calculated_fields",
      type: "Array<EventsCalculatedField>",
    },
    compute: {
      baseName: "compute",
      type: "FormulaAndFunctionEventQueryDefinitionCompute",
      required: true,
    },
    crossOrgUuids: {
      baseName: "cross_org_uuids",
      type: "Array<string>",
    },
    dataSource: {
      baseName: "data_source",
      type: "FormulaAndFunctionEventsDataSource",
      required: true,
    },
    extractions: {
      baseName: "extractions",
      type: "Array<EventsDataExtraction>",
    },
    groupBy: {
      baseName: "group_by",
      type: "FormulaAndFunctionEventQueryGroupByConfig",
    },
    indexes: {
      baseName: "indexes",
      type: "Array<string>",
    },
    name: {
      baseName: "name",
      type: "string",
      required: true,
    },
    search: {
      baseName: "search",
      type: "FormulaAndFunctionEventQueryDefinitionSearch",
    },
    semanticMode: {
      baseName: "semantic_mode",
      type: "FormulaSemanticMode",
    },
    storage: {
      baseName: "storage",
      type: "StorageType",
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
    return FormulaEventsQuery.attributeTypeMap;
  }

  public constructor() {}
}
