/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { MetricTagAggregationRuleDeploymentFailure } from "./MetricTagAggregationRuleDeploymentFailure";
import { MetricTagAggregationRuleDeploymentStatus } from "./MetricTagAggregationRuleDeploymentStatus";
import { MetricTagAggregationRulePagination } from "./MetricTagAggregationRulePagination";

import { AttributeTypeMap, Int64 } from "../../datadog-api-client-common/util";

/**
 * Tag aggregation rule metadata.
 */
export class MetricTagAggregationRuleMeta {
  /**
   * Percentage of Agents with the latest rule.
   */
  "agentCoveragePercent": Int64;
  /**
   * Number of Agents with the latest rule.
   */
  "agentsWithLatestRuleCount": Int64;
  /**
   * Agent deployment failure information.
   */
  "deploymentFailure": MetricTagAggregationRuleDeploymentFailure;
  /**
   * Deployment status of the rule to the Agents.
   * - `deployed`: every Agent applied the latest version of the rule.
   * - `in_progress`: the rule changed less than 5 minutes ago and some Agents haven't applied it yet.
   * - `partially_deployed`: some Agents still hadn't applied the rule 5 minutes after it changed.
   * - `unknown`: the deployment status couldn't be retrieved.
   */
  "deploymentStatus": MetricTagAggregationRuleDeploymentStatus;
  /**
   * Pagination information.
   */
  "page": MetricTagAggregationRulePagination;
  /**
   * Name of the tag aggregation rule.
   */
  "ruleName": string;
  /**
   * Total number of Agents.
   */
  "totalAgentCount": Int64;
  /**
   * Handle of the user who last updated the rule.
   */
  "updatedBy": string;
  /**
   * When the rule was last updated in Unix seconds.
   */
  "updatedTimestamp": Int64;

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
    agentCoveragePercent: {
      baseName: "agent_coverage_percent",
      type: "number",
      required: true,
      format: "int64",
    },
    agentsWithLatestRuleCount: {
      baseName: "agents_with_latest_rule_count",
      type: "number",
      required: true,
      format: "int64",
    },
    deploymentFailure: {
      baseName: "deployment_failure",
      type: "MetricTagAggregationRuleDeploymentFailure",
      required: true,
    },
    deploymentStatus: {
      baseName: "deployment_status",
      type: "MetricTagAggregationRuleDeploymentStatus",
      required: true,
    },
    page: {
      baseName: "page",
      type: "MetricTagAggregationRulePagination",
      required: true,
    },
    ruleName: {
      baseName: "rule_name",
      type: "string",
      required: true,
    },
    totalAgentCount: {
      baseName: "total_agent_count",
      type: "number",
      required: true,
      format: "int64",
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
    additionalProperties: {
      baseName: "additionalProperties",
      type: "{ [key: string]: any; }",
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return MetricTagAggregationRuleMeta.attributeTypeMap;
  }

  public constructor() {}
}
