/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { AiGatewayBudgetEnforcement } from "./AiGatewayBudgetEnforcement";
import { AiGatewayBudgetReportingSummary } from "./AiGatewayBudgetReportingSummary";
import { AiGatewayBudgetSelectorEntry } from "./AiGatewayBudgetSelectorEntry";
import { AiGatewayBudgetWindowPolicy } from "./AiGatewayBudgetWindowPolicy";
import { AiGatewayMonitorStatus } from "./AiGatewayMonitorStatus";

import { AttributeTypeMap, Int64 } from "../../datadog-api-client-common/util";

/**
 * Budget configuration including spend and capacity for the active accounting window.
 */
export class AiGatewayBudgetListAttributes {
  /**
   * Budget capacity in microcents.
   */
  "capacityMicrocents": Int64;
  /**
   * Time when the resource was created.
   */
  "createdAt": Date;
  /**
   * Identifier of the principal that created the resource.
   */
  "createdBy": string;
  /**
   * Capacity enforced for the active window, in microcents.
   */
  "currentPeriodCapacityMicrocents": Int64;
  /**
   * Spend currently counted against the active window, in microcents.
   */
  "currentSpendMicrocents": Int64;
  /**
   * Whether the resource is enabled.
   */
  "enabled": boolean;
  /**
   * Action taken when spend exceeds the budget.
   */
  "enforcement": AiGatewayBudgetEnforcement;
  /**
   * Datadog monitor ID provisioned for this budget. Null when monitor provisioning was skipped or failed.
   */
  "monitorId": Int64 | null;
  /**
   * Result of the last attempt to sync the Datadog monitor with this rule. `rejected` means Datadog refused the change, for example because of the organization's monitor tag policy, so the monitor doesn't reflect the latest saved rule. Saving the rule again retries the sync. Absent until the first attempt is recorded.
   */
  "monitorStatus"?: AiGatewayMonitorStatus;
  /**
   * When the last attempt to sync the Datadog monitor finished. Absent until the first attempt is recorded.
   */
  "monitorStatusCheckedAt"?: Date;
  /**
   * Why Datadog rejected the monitor change. Set only when `monitor_status` is `rejected`.
   */
  "monitorStatusReason"?: string;
  /**
   * Tags added to the budget's Datadog monitor. Empty when there are none.
   */
  "monitorTags"?: Array<string>;
  /**
   * Human-readable resource name.
   */
  "name": string;
  /**
   * Health across all counters in the active accounting window. Includes hidden counters; contains no scope values or identities.
   */
  "reportingSummary"?: AiGatewayBudgetReportingSummary;
  /**
   * Whether provider or model scope metadata was withheld. Omit unchanged scope fields on an unrelated update to preserve their saved values.
   */
  "scopeRestricted": boolean;
  /**
   * Time when the budget's scope (its user, Team, tags, or selector values) last changed. Null if the scope
   * has not changed since the budget was created. Send it back as `expected_scope_updated_at`, or send an empty
   * string when it is null; the comparison uses millisecond precision, so a value that round-trips through a
   * date type with millisecond precision still matches.
   */
  "scopeUpdatedAt"?: Date;
  /**
   * Dimension rules for a template budget. A nonempty selector creates independent counters for matched instances. Omit or pass an empty selector for a legacy fixed-scope budget.
   */
  "selector"?: Array<AiGatewayBudgetSelectorEntry>;
  /**
   * Request tags that must match for the budget to apply.
   */
  "tags": { [key: string]: string };
  /**
   * Optional Datadog Team scope.
   */
  "teamId"?: string;
  /**
   * Time when the resource was last updated.
   */
  "updatedAt": Date;
  /**
   * User scope. Omitted when the budget is not user-scoped.
   */
  "userId"?: string;
  /**
   * Fraction of capacity at which to issue a warning.
   */
  "warningThreshold": number;
  /**
   * End of the active accounting window.
   */
  "windowEnd": Date;
  /**
   * UTC accounting period for a budget.
   */
  "windowPolicy": AiGatewayBudgetWindowPolicy;
  /**
   * Start of the active accounting window.
   */
  "windowStart": Date;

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
    capacityMicrocents: {
      baseName: "capacity_microcents",
      type: "number",
      required: true,
      format: "int64",
    },
    createdAt: {
      baseName: "created_at",
      type: "Date",
      required: true,
      format: "date-time",
    },
    createdBy: {
      baseName: "created_by",
      type: "string",
      required: true,
    },
    currentPeriodCapacityMicrocents: {
      baseName: "current_period_capacity_microcents",
      type: "number",
      required: true,
      format: "int64",
    },
    currentSpendMicrocents: {
      baseName: "current_spend_microcents",
      type: "number",
      required: true,
      format: "int64",
    },
    enabled: {
      baseName: "enabled",
      type: "boolean",
      required: true,
    },
    enforcement: {
      baseName: "enforcement",
      type: "AiGatewayBudgetEnforcement",
      required: true,
    },
    monitorId: {
      baseName: "monitor_id",
      type: "number",
      required: true,
      format: "int64",
    },
    monitorStatus: {
      baseName: "monitor_status",
      type: "AiGatewayMonitorStatus",
    },
    monitorStatusCheckedAt: {
      baseName: "monitor_status_checked_at",
      type: "Date",
      format: "date-time",
    },
    monitorStatusReason: {
      baseName: "monitor_status_reason",
      type: "string",
    },
    monitorTags: {
      baseName: "monitor_tags",
      type: "Array<string>",
    },
    name: {
      baseName: "name",
      type: "string",
      required: true,
    },
    reportingSummary: {
      baseName: "reporting_summary",
      type: "AiGatewayBudgetReportingSummary",
    },
    scopeRestricted: {
      baseName: "scope_restricted",
      type: "boolean",
      required: true,
    },
    scopeUpdatedAt: {
      baseName: "scope_updated_at",
      type: "Date",
      format: "date-time",
    },
    selector: {
      baseName: "selector",
      type: "Array<AiGatewayBudgetSelectorEntry>",
    },
    tags: {
      baseName: "tags",
      type: "{ [key: string]: string; }",
      required: true,
    },
    teamId: {
      baseName: "team_id",
      type: "string",
      format: "uuid",
    },
    updatedAt: {
      baseName: "updated_at",
      type: "Date",
      required: true,
      format: "date-time",
    },
    userId: {
      baseName: "user_id",
      type: "string",
      format: "uuid",
    },
    warningThreshold: {
      baseName: "warning_threshold",
      type: "number",
      required: true,
      format: "double",
    },
    windowEnd: {
      baseName: "window_end",
      type: "Date",
      required: true,
      format: "date-time",
    },
    windowPolicy: {
      baseName: "window_policy",
      type: "AiGatewayBudgetWindowPolicy",
      required: true,
    },
    windowStart: {
      baseName: "window_start",
      type: "Date",
      required: true,
      format: "date-time",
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
    return AiGatewayBudgetListAttributes.attributeTypeMap;
  }

  public constructor() {}
}
