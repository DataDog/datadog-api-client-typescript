/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { AiGatewayBudgetEnforcement } from "./AiGatewayBudgetEnforcement";
import { AiGatewayBudgetSelectorEntry } from "./AiGatewayBudgetSelectorEntry";

import { AttributeTypeMap, Int64 } from "../../datadog-api-client-common/util";

/**
 * Mutable attributes of an AI Gateway budget. Only the attributes sent are changed.
 */
export class AiGatewayBudgetUpdateAttributes {
  /**
   * Whether a capacity change also applies to the active accounting period. Requires capacity_microcents. Unsupported for template budgets.
   */
  "applyToCurrentPeriod"?: boolean;
  /**
   * Default capacity for future accounting periods, in microcents.
   */
  "capacityMicrocents"?: Int64;
  /**
   * Whether the budget is enabled.
   */
  "enabled"?: boolean;
  /**
   * Action taken when spend exceeds the budget.
   */
  "enforcement"?: AiGatewayBudgetEnforcement;
  /**
   * The `scope_updated_at` value the client last read, in RFC 3339 format, or an empty string if the scope has
   * never changed. Omit to skip the check. The comparison uses millisecond precision, so a value that
   * round-trips through a date type with millisecond precision still matches. When the update sends a scope
   * attribute or sets `track_existing` to `true`, and the saved scope has changed since, the update returns 409.
   * The check detects only scope changes whose timestamps differ at millisecond precision.
   */
  "expectedScopeUpdatedAt"?: string;
  /**
   * Replaces the tags added to the budget's Datadog monitor and updates the monitor. An empty array removes them. Null or omitted keeps them. The rules on create apply. Returns 400 when Monitor Gateway rejects the monitor with the new tags.
   */
  "monitorTags"?: Array<string>;
  /**
   * Human-readable resource name.
   */
  "name"?: string;
  /**
   * Optional reason recorded with an active-period capacity adjustment.
   */
  "reason"?: string;
  /**
   * Replaces the selector of a template budget. Applies only to budgets with a selector. Send the same
   * dimensions with the same `per_value` flags as the saved selector; only the `values` of each entry can
   * change. An entry with `per_value` set to `true` can switch between a list and any value (`values`
   * omitted), and its list must keep at least two values. An entry with `per_value` set to `false` that lists
   * values must keep a list. Omit to keep the current selector.
   */
  "selector"?: Array<AiGatewayBudgetSelectorEntry>;
  /**
   * Replaces all scope tags of a budget without a selector. An empty object clears them. Omit to keep the
   * current tags. Keys must be nonempty and at most 256 characters, and reserved metadata keys are rejected.
   */
  "tags"?: { [key: string]: string };
  /**
   * Replaces the Datadog Team scope with a Team UUID. An empty string clears it. Omit to keep the current
   * Team scope. Applies only to budgets without a selector.
   */
  "teamId"?: string;
  /**
   * Recount current-period spend from historical priced LLM Observability spans. Each counter is adjusted by
   * the difference between the spend that matches the budget's current scope this period and the spend already
   * charged to the budget, and never goes below zero. Charges recorded after the recount starts are kept. After
   * a scope change, the recount adds earlier spend that now matches and removes spend that no longer matches,
   * down to zero when the new scope has none. For a template budget, each counter is recounted. Defaults to
   * false. When false, spend already counted in the current period is kept. The response's
   * `track_existing_status` reports whether the recount succeeded. To retry a failed recount, including one that
   * followed a scope change, send an update with `track_existing` set to `true` and the `scope_updated_at` from
   * the failed recount's response as `expected_scope_updated_at`, so the retry recounts the same scope. A 409
   * means the scope changed since; read the budget again before retrying.
   */
  "trackExisting"?: boolean;
  /**
   * Replaces the user scope with a user UUID. An empty string clears it. Omit to keep the current user scope.
   * Applies only to budgets without a selector.
   */
  "userId"?: string;
  /**
   * Fraction of capacity at which to issue a warning.
   */
  "warningThreshold"?: number;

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
    applyToCurrentPeriod: {
      baseName: "apply_to_current_period",
      type: "boolean",
    },
    capacityMicrocents: {
      baseName: "capacity_microcents",
      type: "number",
      format: "int64",
    },
    enabled: {
      baseName: "enabled",
      type: "boolean",
    },
    enforcement: {
      baseName: "enforcement",
      type: "AiGatewayBudgetEnforcement",
    },
    expectedScopeUpdatedAt: {
      baseName: "expected_scope_updated_at",
      type: "string",
    },
    monitorTags: {
      baseName: "monitor_tags",
      type: "Array<string>",
    },
    name: {
      baseName: "name",
      type: "string",
    },
    reason: {
      baseName: "reason",
      type: "string",
    },
    selector: {
      baseName: "selector",
      type: "Array<AiGatewayBudgetSelectorEntry>",
    },
    tags: {
      baseName: "tags",
      type: "{ [key: string]: string; }",
    },
    teamId: {
      baseName: "team_id",
      type: "string",
    },
    trackExisting: {
      baseName: "track_existing",
      type: "boolean",
    },
    userId: {
      baseName: "user_id",
      type: "string",
    },
    warningThreshold: {
      baseName: "warning_threshold",
      type: "number",
      format: "double",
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
    return AiGatewayBudgetUpdateAttributes.attributeTypeMap;
  }

  public constructor() {}
}
