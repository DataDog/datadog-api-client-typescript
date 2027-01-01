/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { UserJourneyFunnelQueryComputeAggregation } from "./UserJourneyFunnelQueryComputeAggregation";
import { UserJourneyFunnelQueryComputeMetric } from "./UserJourneyFunnelQueryComputeMetric";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Aggregation computation configuration.
 */
export class UserJourneyFunnelQueryCompute {
  /**
   * User Journey Funnel Query Compute Aggregation.
   */
  "aggregation": UserJourneyFunnelQueryComputeAggregation;
  /**
   * User Journey Funnel Query Compute Metric.
   */
  "metric": UserJourneyFunnelQueryComputeMetric;

  /**
   * @ignore
   */
  "_unparsed"?: boolean;

  /**
   * @ignore
   */
  static readonly attributeTypeMap: AttributeTypeMap = {
    aggregation: {
      baseName: "aggregation",
      type: "UserJourneyFunnelQueryComputeAggregation",
      required: true,
    },
    metric: {
      baseName: "metric",
      type: "UserJourneyFunnelQueryComputeMetric",
      required: true,
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return UserJourneyFunnelQueryCompute.attributeTypeMap;
  }

  public constructor() {}
}
