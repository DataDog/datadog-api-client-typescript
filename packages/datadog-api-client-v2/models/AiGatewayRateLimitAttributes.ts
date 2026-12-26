/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { AiGatewayMonitorStatus } from "./AiGatewayMonitorStatus";
import { AiGatewayRateLimitMode } from "./AiGatewayRateLimitMode";
import { AiGatewayRateLimitSelectorEntry } from "./AiGatewayRateLimitSelectorEntry";
import { AiGatewayRateLimitWindowLimit } from "./AiGatewayRateLimitWindowLimit";

import { AttributeTypeMap, Int64 } from "../../datadog-api-client-common/util";

/**
 * Attributes of an AI Gateway rate limit.
 */
export class AiGatewayRateLimitAttributes {
  /**
   * Whether the caller can explore matching traffic without exposing protected provider or model references.
   */
  "canQueryMatchingTraffic"?: boolean;
  /**
   * Whether the caller can query usage time series for this rate limit's rolling window, including values split by dimension.
   */
  "canQueryWindowUsage"?: boolean;
  /**
   * Maximum priced spend per rolling minute, in microcents of 1e-8 USD each, shared by all matching traffic, or per counter for a template rate limit. Null when this rule does not limit cost.
   */
  "costMicrocentsPerMinute"?: Int64;
  /**
   * Creation timestamp.
   */
  "createdAt": Date;
  /**
   * Email of the user who created this rate limit.
   */
  "createdBy": string;
  /**
   * Whether this rate limit is active.
   */
  "enabled": boolean;
  /**
   * Maximum input tokens per rolling minute shared by all matching traffic, or per counter for a template rate limit. Null when this rule does not limit input tokens.
   */
  "inputTokensPerMinute"?: Int64;
  /**
   * Whether the selector gives each matching value its own allowance, that is, whether it has at least one per_value entry. Returned even when scope_restricted hides the selector.
   */
  "isTemplate": boolean;
  /**
   * Action taken when request rate exceeds the limit.
   */
  "mode": AiGatewayRateLimitMode;
  /**
   * Datadog monitor that alerts on this rule. Null until one is provisioned.
   */
  "monitorId"?: Int64;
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
   * Tags added to the rate limit's Datadog monitor. Empty when there are none.
   */
  "monitorTags"?: Array<string>;
  /**
   * Rate limit name.
   */
  "name": string;
  /**
   * Maximum output tokens per rolling minute shared by all matching traffic, or per counter for a template rate limit. Null when this rule does not limit output tokens.
   */
  "outputTokensPerMinute"?: Int64;
  /**
   * Maximum requests per rolling minute shared by all matching traffic, or per counter for a template rate limit. Null when this rule does not limit requests.
   */
  "requestsPerMinute"?: Int64;
  /**
   * Increases on every change to the definition.
   */
  "revision": Int64;
  /**
   * Whether provider or model scope metadata was withheld. Omit unchanged scope fields on an unrelated update to preserve their saved values.
   */
  "scopeRestricted": boolean;
  /**
   * Dimension rules for a template rate limit, which gives each matched user, Team, or value its own allowance with the rule's limits. Can't be combined with user_id, team_id, or tags, and can't be changed after creation. Omit for a rule with one shared allowance.
   */
  "selector"?: Array<AiGatewayRateLimitSelectorEntry>;
  /**
   * Optional scope tags, such as provider, model, ml_app, or custom dimensions. A request matches when it has all of these tags.
   */
  "tags": { [key: string]: string };
  /**
   * Optional Team UUID. Count only requests attributed to this Datadog Team.
   */
  "teamId"?: string;
  /**
   * Dimensions of the selector's per_value entries, such as user_id or tag:env, each matching value of which gets its own allowance. Empty unless is_template is true. Returned even when scope_restricted hides the selector.
   */
  "templateSplitDims": Array<string>;
  /**
   * Last modification timestamp.
   */
  "updatedAt": Date;
  /**
   * Email of the user who last modified this rate limit.
   */
  "updatedBy": string;
  /**
   * Optional user UUID. Count only this user's requests.
   */
  "userId"?: string;
  /**
   * Limits over rolling windows longer than a minute. Each limit counts the rule's matching traffic, or each counter of a template rate limit, over its window. Per-minute limits are in the `*_per_minute` fields. This list is empty when the rule has no window limits.
   */
  "windowLimits"?: Array<AiGatewayRateLimitWindowLimit>;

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
    canQueryMatchingTraffic: {
      baseName: "can_query_matching_traffic",
      type: "boolean",
    },
    canQueryWindowUsage: {
      baseName: "can_query_window_usage",
      type: "boolean",
    },
    costMicrocentsPerMinute: {
      baseName: "cost_microcents_per_minute",
      type: "number",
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
    enabled: {
      baseName: "enabled",
      type: "boolean",
      required: true,
    },
    inputTokensPerMinute: {
      baseName: "input_tokens_per_minute",
      type: "number",
      format: "int64",
    },
    isTemplate: {
      baseName: "is_template",
      type: "boolean",
      required: true,
    },
    mode: {
      baseName: "mode",
      type: "AiGatewayRateLimitMode",
      required: true,
    },
    monitorId: {
      baseName: "monitor_id",
      type: "number",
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
    outputTokensPerMinute: {
      baseName: "output_tokens_per_minute",
      type: "number",
      format: "int64",
    },
    requestsPerMinute: {
      baseName: "requests_per_minute",
      type: "number",
      format: "int64",
    },
    revision: {
      baseName: "revision",
      type: "number",
      required: true,
      format: "int64",
    },
    scopeRestricted: {
      baseName: "scope_restricted",
      type: "boolean",
      required: true,
    },
    selector: {
      baseName: "selector",
      type: "Array<AiGatewayRateLimitSelectorEntry>",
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
    templateSplitDims: {
      baseName: "template_split_dims",
      type: "Array<string>",
      required: true,
    },
    updatedAt: {
      baseName: "updated_at",
      type: "Date",
      required: true,
      format: "date-time",
    },
    updatedBy: {
      baseName: "updated_by",
      type: "string",
      required: true,
    },
    userId: {
      baseName: "user_id",
      type: "string",
      format: "uuid",
    },
    windowLimits: {
      baseName: "window_limits",
      type: "Array<AiGatewayRateLimitWindowLimit>",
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
    return AiGatewayRateLimitAttributes.attributeTypeMap;
  }

  public constructor() {}
}
