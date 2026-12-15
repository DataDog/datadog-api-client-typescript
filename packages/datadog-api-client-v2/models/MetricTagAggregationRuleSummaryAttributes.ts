/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { MetricTagAggregationRuleDeploymentStatus } from "./MetricTagAggregationRuleDeploymentStatus";

import { AttributeTypeMap, Int64 } from "../../datadog-api-client-common/util";

/**
 * Attributes of a tag aggregation rule summary.
 */
export class MetricTagAggregationRuleSummaryAttributes {
  /**
   * Number of metrics in the rule. Zero when an update removed every metric.
   */
  "count": Int64;
  /**
   * Deployment status of the rule to the Agents.
   * - `deployed`: every Agent applied the latest version of the rule.
   * - `in_progress`: the rule changed less than 5 minutes ago and some Agents haven't applied it yet.
   * - `partially_deployed`: some Agents still hadn't applied the rule 5 minutes after it changed.
   * - `unknown`: the deployment status couldn't be retrieved.
   */
  "deploymentStatus": MetricTagAggregationRuleDeploymentStatus;
  /**
   * Name of the tag aggregation rule.
   */
  "ruleName": string;
  /**
   * Handle of the user who last updated the rule.
   */
  "updatedBy": string;
  /**
   * When the rule was last updated in Unix seconds.
   */
  "updatedTimestamp": Int64;
  /**
   * Version of the tag aggregation rule.
   */
  "version": Int64;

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
    deploymentStatus: {
      baseName: "deployment_status",
      type: "MetricTagAggregationRuleDeploymentStatus",
      required: true,
    },
    ruleName: {
      baseName: "rule_name",
      type: "string",
      required: true,
    },
    updatedBy: {
      baseName: "updated_by",
      type: "string",
      required: true,
    },
    updatedTimestamp: {
      baseName: "updated_timestamp",
      type: "number",
      required: true,
      format: "int64",
    },
    version: {
      baseName: "version",
      type: "number",
      required: true,
      format: "int64",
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
    return MetricTagAggregationRuleSummaryAttributes.attributeTypeMap;
  }

  public constructor() {}
}
