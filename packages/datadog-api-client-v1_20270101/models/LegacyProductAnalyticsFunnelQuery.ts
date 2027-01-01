/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { LegacyProductAnalyticsFunnelQueryDataSource } from "./LegacyProductAnalyticsFunnelQueryDataSource";
import { RumFunnelStep } from "./RumFunnelStep";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Deprecated - Legacy funnel query format; no further feature updates will be made to it.
 */
export class LegacyProductAnalyticsFunnelQuery {
  /**
   * Data source for the query.
   */
  "dataSource": LegacyProductAnalyticsFunnelQueryDataSource;
  /**
   * Query string used to filter results.
   */
  "queryString": string;
  /**
   * Steps.
   */
  "steps": Array<RumFunnelStep>;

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
      type: "LegacyProductAnalyticsFunnelQueryDataSource",
      required: true,
    },
    queryString: {
      baseName: "query_string",
      type: "string",
      required: true,
    },
    steps: {
      baseName: "steps",
      type: "Array<RumFunnelStep>",
      required: true,
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return LegacyProductAnalyticsFunnelQuery.attributeTypeMap;
  }

  public constructor() {}
}
