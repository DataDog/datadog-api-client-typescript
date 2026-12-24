/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { FormulaSloQueryDataSource } from "./FormulaSloQueryDataSource";
import { SloGroupMode } from "./SloGroupMode";
import { SloMeasure } from "./SloMeasure";
import { SloQueryType } from "./SloQueryType";
import { SloTimeWindow } from "./SloTimeWindow";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Formula Slo Query.
 */
export class FormulaSloQuery {
  /**
   * Additional query filters.
   */
  "additionalQueryFilters"?: string;
  /**
   * option to enable or disable corrections. Default is enabled
   */
  "applyCorrections"?: boolean;
  /**
   * Data source for the query.
   */
  "dataSource": FormulaSloQueryDataSource;
  /**
   * Slo Group Mode.
   */
  "groupMode": SloGroupMode;
  /**
   * Which kind of measurement to compute for the SLO over time.
   * Each of these is a different way of understanding the status of the SLO history
   */
  "measure": SloMeasure;
  /**
   * Name.
   */
  "name": string;
  /**
   * Slo id.
   */
  "sloId": string;
  /**
   * Slo Query Type.
   */
  "sloQueryType": SloQueryType;
  /**
   * Time window over which to evaluate the SLO to get its value.
   * Note that this isn't the same as the time window for the graph; this means that for each data point in the SLO history, the SLO is evaluated for the time range ending at the time of the data point
   */
  "sloTimeWindow"?: SloTimeWindow;

  /**
   * @ignore
   */
  "_unparsed"?: boolean;

  /**
   * @ignore
   */
  static readonly attributeTypeMap: AttributeTypeMap = {
    additionalQueryFilters: {
      baseName: "additional_query_filters",
      type: "string",
    },
    applyCorrections: {
      baseName: "apply_corrections",
      type: "boolean",
    },
    dataSource: {
      baseName: "data_source",
      type: "FormulaSloQueryDataSource",
      required: true,
    },
    groupMode: {
      baseName: "group_mode",
      type: "SloGroupMode",
      required: true,
    },
    measure: {
      baseName: "measure",
      type: "SloMeasure",
      required: true,
    },
    name: {
      baseName: "name",
      type: "string",
      required: true,
    },
    sloId: {
      baseName: "slo_id",
      type: "string",
      required: true,
    },
    sloQueryType: {
      baseName: "slo_query_type",
      type: "SloQueryType",
      required: true,
    },
    sloTimeWindow: {
      baseName: "slo_time_window",
      type: "SloTimeWindow",
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return FormulaSloQuery.attributeTypeMap;
  }

  public constructor() {}
}
