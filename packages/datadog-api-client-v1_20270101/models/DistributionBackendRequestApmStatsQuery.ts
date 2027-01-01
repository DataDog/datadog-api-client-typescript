/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { ApmStatsQuery } from "./ApmStatsQuery";
import { RequestStyle } from "./RequestStyle";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Distribution Backend Request Apm Stats Query.
 */
export class DistributionBackendRequestApmStatsQuery {
  /**
   * Apm Stats Query.
   */
  "apmStatsQuery": ApmStatsQuery;
  /**
   * Request Style.
   */
  "style"?: RequestStyle;

  /**
   * @ignore
   */
  "_unparsed"?: boolean;

  /**
   * @ignore
   */
  static readonly attributeTypeMap: AttributeTypeMap = {
    apmStatsQuery: {
      baseName: "apm_stats_query",
      type: "ApmStatsQuery",
      required: true,
    },
    style: {
      baseName: "style",
      type: "RequestStyle",
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return DistributionBackendRequestApmStatsQuery.attributeTypeMap;
  }

  public constructor() {}
}
