/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { ComparisonRequest } from "./ComparisonRequest";
import { LogQueryDefinition } from "./LogQueryDefinition";
import { ThresholdFormattingRule } from "./ThresholdFormattingRule";
import { WidgetAggregator } from "./WidgetAggregator";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Query Value Backend Request Audit Query.
 */
export class QueryValueBackendRequestAuditQuery {
  /**
   * Widget Aggregator.
   */
  "aggregator"?: WidgetAggregator;
  /**
   * Log Query Definition.
   */
  "auditQuery": LogQueryDefinition;
  /**
   * Comparison Request.
   */
  "comparison"?: ComparisonRequest;
  /**
   * Conditional formatting rules.
   */
  "conditionalFormats"?: Array<ThresholdFormattingRule>;

  /**
   * @ignore
   */
  "_unparsed"?: boolean;

  /**
   * @ignore
   */
  static readonly attributeTypeMap: AttributeTypeMap = {
    aggregator: {
      baseName: "aggregator",
      type: "WidgetAggregator",
    },
    auditQuery: {
      baseName: "audit_query",
      type: "LogQueryDefinition",
      required: true,
    },
    comparison: {
      baseName: "comparison",
      type: "ComparisonRequest",
    },
    conditionalFormats: {
      baseName: "conditional_formats",
      type: "Array<ThresholdFormattingRule>",
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return QueryValueBackendRequestAuditQuery.attributeTypeMap;
  }

  public constructor() {}
}
