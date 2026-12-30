/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Details of a rule.
 */
export class RuleAttributes {
  /**
   * The scorecard name to which this rule must belong. Use `scorecard_name` instead.
   */
  "category"?: string;
  /**
   * Commit of the Git repository the rule was last ingested from. Set for rules managed in Git.
   */
  "commitSha"?: string;
  /**
   * Creation time of the rule outcome.
   */
  "createdAt"?: Date;
  /**
   * Defines if the rule is a custom rule.
   */
  "custom"?: boolean;
  /**
   * Explanation of the rule.
   */
  "description"?: string;
  /**
   * If enabled, the rule is calculated as part of the score.
   */
  "enabled"?: boolean;
  /**
   * How a rule defined in a Git repository was ingested. Omitted for rules managed through the API or the UI.
   */
  "ingestionSource"?: string;
  /**
   * The maturity level of the rule (1, 2, or 3).
   */
  "level"?: number;
  /**
   * Time of the last rule outcome modification.
   */
  "modifiedAt"?: Date;
  /**
   * Name of the rule.
   */
  "name"?: string;
  /**
   * Handle of the team that owns the rule. Datadog does not check that the team exists.
   */
  "owner"?: string;
  /**
   * The DDSQL query that evaluates a `ddsql` rule. See `policy_definition` in the create request for the query contract.
   */
  "policyDefinition"?: string;
  /**
   * How the rule is evaluated: `ddsql` for a rule evaluated by the DDSQL query in `policy_definition`, or `manual` for a rule whose outcomes come from a linked workflow or from the outcomes API.
   * Omitted for a manual rule created without a policy type. Built-in rules can return other values, such as `com.datadoghq.*` types.
   */
  "policyType"?: string;
  /**
   * The legacy query that filters which entities this rule applies to.
   * Read the `policy_scope` resource instead, returned in `included` on create and update, and with `include=policy_scope` on list.
   */
  "scopeQuery"?: string;
  /**
   * The scorecard name to which this rule must belong.
   */
  "scorecardName"?: string;
  /**
   * Path of the file that defines the rule in its Git repository. Set for rules managed in Git.
   */
  "sourceFilePath"?: string;
  /**
   * ID of the Git repository that defines the rule. Set for rules managed in Git, whose policy and scope cannot be changed through the API.
   */
  "sourceRepoId"?: string;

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
    category: {
      baseName: "category",
      type: "string",
    },
    commitSha: {
      baseName: "commit_sha",
      type: "string",
    },
    createdAt: {
      baseName: "created_at",
      type: "Date",
      format: "date-time",
    },
    custom: {
      baseName: "custom",
      type: "boolean",
    },
    description: {
      baseName: "description",
      type: "string",
    },
    enabled: {
      baseName: "enabled",
      type: "boolean",
    },
    ingestionSource: {
      baseName: "ingestion_source",
      type: "string",
    },
    level: {
      baseName: "level",
      type: "number",
    },
    modifiedAt: {
      baseName: "modified_at",
      type: "Date",
      format: "date-time",
    },
    name: {
      baseName: "name",
      type: "string",
    },
    owner: {
      baseName: "owner",
      type: "string",
    },
    policyDefinition: {
      baseName: "policy_definition",
      type: "string",
    },
    policyType: {
      baseName: "policy_type",
      type: "string",
    },
    scopeQuery: {
      baseName: "scope_query",
      type: "string",
    },
    scorecardName: {
      baseName: "scorecard_name",
      type: "string",
    },
    sourceFilePath: {
      baseName: "source_file_path",
      type: "string",
    },
    sourceRepoId: {
      baseName: "source_repo_id",
      type: "string",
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
    return RuleAttributes.attributeTypeMap;
  }

  public constructor() {}
}
