/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { RulePolicyType } from "./RulePolicyType";
import { ScorecardPolicyScope } from "./ScorecardPolicyScope";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Attributes for creating or updating a rule. Server-managed fields (created_at, modified_at, custom) are excluded.
 * Set the scorecard with one of `scorecard_id` or `scorecard_name`. When both are sent, `scorecard_id` is used.
 * For a rule defined in a Git repository (`source_repo_id` or `source_file_path` is set), an update ignores the policy and scope fields and changes only the other attributes.
 */
export class RuleAttributesRequest {
  /**
   * The scorecard name to which this rule must belong. Use `scorecard_name` instead.
   */
  "category"?: string;
  /**
   * Explanation of the rule.
   */
  "description"?: string;
  /**
   * If enabled, the rule is calculated as part of the score.
   */
  "enabled"?: boolean;
  /**
   * The maturity level of the rule (1, 2, or 3).
   */
  "level"?: number;
  /**
   * Name of the rule. Must be unique in the organization; a duplicate name returns 400.
   */
  "name"?: string;
  /**
   * Handle of the team that owns the rule. Datadog does not check that the team exists.
   */
  "owner"?: string;
  /**
   * The DDSQL query that evaluates the rule, required when `policy_type` is `ddsql`.
   * The query must be a single `SELECT` statement that returns these string columns. Other columns are ignored.
   * - `entity_kind`: the kind of the entity, for example `service`.
   * - `entity_key`: the name of the entity, for example `my-service`. Together with `entity_kind`, it must form a valid entity reference.
   * - `state`: `pass`, `fail`, or `skip`. The column must be able to produce both `pass` and `fail`, for example with `CASE WHEN ... THEN 'pass' ELSE 'fail' END AS state`.
   *
   * An entity can appear in several rows only with the same state, and the query can return at most 100,000 entities. The query cannot use common table expressions (`WITH`) or set operations (`UNION`, `INTERSECT`, `EXCEPT`).
   * It can read these tables: `dd.services`, `dd.queues`, `dd.datastores`, `dd.systems`, `dd.teams`, `dd.monitors`, `dd.monitor_groups`, `dd.service_level_objectives`, `dd.service_deployments`, `dd.logs`, `dd.oncall_units`, and `dd.services_to_oncall_units`. Some organizations can also read infrastructure tables.
   * The entities the rule applies to are the ones the query returns: put the entity filter in the query's `WHERE` clause rather than in `policy_scope`.
   *
   * Datadog runs the query when the rule is saved. A query that reads data the user cannot access returns 403. An invalid query returns 400, and the error in the raw response body has one of these values in its `code` field: `timeout`, `invalid_syntax`, `result_too_large`, `cte_not_allowed`, `set_operation_not_allowed`, `unsupported_table`, `invalid_state_definition`, `missing_columns`, `invalid_state`, or `invalid_entity`.
   *
   * Examples:
   * - Services with a deployment recorded in `dd.service_deployments` pass: `SELECT 'service' AS entity_kind, service.name AS entity_key, CASE WHEN service.name IN (SELECT service_name FROM dd.service_deployments) THEN 'pass' ELSE 'fail' END AS state FROM dd.services AS service WHERE service.is_archived = FALSE`
   * - Services with at least one contact pass: `SELECT 'service' AS entity_kind, s.name AS entity_key, CASE WHEN BOOL_OR(contact IS NOT NULL) THEN 'pass' ELSE 'fail' END AS state FROM dd.services AS s LEFT JOIN json_array_elements(s.contacts) AS contact ON true WHERE s.is_archived = FALSE GROUP BY s.name`
   */
  "policyDefinition"?: string;
  /**
   * The entities a rule or campaign applies to, as one entity query per kind. Replaces `scope_query` on rules and `entity_scope` on campaigns; do not send both.
   */
  "policyScope"?: ScorecardPolicyScope;
  /**
   * How the rule is evaluated. `ddsql` evaluates the DDSQL query in `policy_definition`. `manual` takes its outcomes from a linked workflow or from the outcomes API, and must be sent without `policy_definition`.
   * `policy_type` and `policy_definition` go together: send both for a `ddsql` rule, and an invalid query returns 400.
   * On create, only `ddsql` is accepted. To create a manual rule, omit `policy_type` and `policy_definition`.
   * On update, omitting both keeps the stored policy, and `manual` removes the DDSQL query.
   */
  "policyType"?: RulePolicyType;
  /**
   * The legacy query that filters which entities this rule applies to. Use `policy_scope` instead. Do not send both.
   */
  "scopeQuery"?: string;
  /**
   * ID of an existing scorecard the rule belongs to. An unknown ID returns 400.
   */
  "scorecardId"?: string;
  /**
   * Name of the scorecard the rule belongs to. The scorecard is created if no scorecard has this name. A scorecard is deleted when its last rule is deleted.
   */
  "scorecardName"?: string;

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
    description: {
      baseName: "description",
      type: "string",
    },
    enabled: {
      baseName: "enabled",
      type: "boolean",
    },
    level: {
      baseName: "level",
      type: "number",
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
    policyScope: {
      baseName: "policy_scope",
      type: "ScorecardPolicyScope",
    },
    policyType: {
      baseName: "policy_type",
      type: "RulePolicyType",
    },
    scopeQuery: {
      baseName: "scope_query",
      type: "string",
    },
    scorecardId: {
      baseName: "scorecard_id",
      type: "string",
    },
    scorecardName: {
      baseName: "scorecard_name",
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
    return RuleAttributesRequest.attributeTypeMap;
  }

  public constructor() {}
}
