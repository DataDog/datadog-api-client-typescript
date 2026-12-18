/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { AttributeTypeMap, Int64 } from "../../datadog-api-client-common/util";

/**
 * Attributes of an Agent filtering rule summary.
 */
export class MetricAgentFilteringRuleSummaryAttributes {
  /**
   * Number of configured entries of all four entry types (metric names; prefixes; except prefixes; except metric names). Configured entries and not expanded matches; equals the single-rule meta.page.total_filtered_count without filters or search.
   */
  "count": Int64;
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
    count: {
      baseName: "count",
      type: "number",
      required: true,
      format: "int64",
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
    return MetricAgentFilteringRuleSummaryAttributes.attributeTypeMap;
  }

  public constructor() {}
}
