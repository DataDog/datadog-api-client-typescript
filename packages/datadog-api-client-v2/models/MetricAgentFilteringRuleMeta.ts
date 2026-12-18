/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { MetricAgentFilteringDeploymentFailure } from "./MetricAgentFilteringDeploymentFailure";
import { MetricFilteringPagination } from "./MetricFilteringPagination";

import { AttributeTypeMap, Int64 } from "../../datadog-api-client-common/util";

/**
 * Agent filtering rule metadata.
 */
export class MetricAgentFilteringRuleMeta {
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
  "deploymentFailure": MetricAgentFilteringDeploymentFailure;
  /**
   * Deployment status of the Agent rule.
   */
  "deploymentStatus": string;
  /**
   * Where the rule is enforced: `agent` or `server`.
   */
  "enforcement": string;
  /**
   * Time the rule was last modified.
   */
  "modifiedAt": Date;
  /**
   * Handle of the user who last modified the rule.
   */
  "modifiedByHandle": string | null;
  /**
   * Name of the filtering rule.
   */
  "name": string;
  /**
   * Pagination information.
   */
  "page": MetricFilteringPagination;
  /**
   * Total number of Agents.
   */
  "totalAgentCount": Int64;
  /**
   * Version of the filtering rule.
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
      type: "MetricAgentFilteringDeploymentFailure",
      required: true,
    },
    deploymentStatus: {
      baseName: "deployment_status",
      type: "string",
      required: true,
    },
    enforcement: {
      baseName: "enforcement",
      type: "string",
      required: true,
    },
    modifiedAt: {
      baseName: "modified_at",
      type: "Date",
      required: true,
      format: "date-time",
    },
    modifiedByHandle: {
      baseName: "modified_by_handle",
      type: "string",
      required: true,
    },
    name: {
      baseName: "name",
      type: "string",
      required: true,
    },
    page: {
      baseName: "page",
      type: "MetricFilteringPagination",
      required: true,
    },
    totalAgentCount: {
      baseName: "total_agent_count",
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
    return MetricAgentFilteringRuleMeta.attributeTypeMap;
  }

  public constructor() {}
}
