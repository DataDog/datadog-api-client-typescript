/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * The type of the timeline event. `COMMENT` cells carry a comment message, `CASE_CREATED` the work item's initial fields, `CASE_LIFECYCLE` a status change, `ATTRIBUTE_UPDATE` and `CUSTOM_ATTRIBUTE_UPDATED` a field change. The other types have no typed content, so strictly typed clients receive their `cell_content` unparsed.
 */

export type TimelineCellType =
  | typeof COMMENT
  | typeof ATTRIBUTE_UPDATE
  | typeof CASE_LIFECYCLE
  | typeof CASE_CREATED
  | typeof INTEGRATION
  | typeof NOTEBOOK_ADDED
  | typeof AUTO_CLOSED
  | typeof PROJECT_UPDATED
  | typeof EC_SIGNALS_DELETED
  | typeof CUSTOM
  | typeof RECOMMENDATION_ERROR_TRACKING_FIX
  | typeof CASE_LINK_AFFECTED
  | typeof CASE_MERGED
  | typeof CUSTOM_ATTRIBUTE_UPDATED
  | typeof ATTACHMENT
  | typeof REVIEW_DECISIONS_REQUESTED
  | typeof REVIEW_DECISION_RESOLVED
  | typeof REVIEW_DELETED
  | typeof REVIEW_UPDATED
  | typeof AGENT_SESSION_STARTED
  | UnparsedObject;
export const COMMENT = "COMMENT";
export const ATTRIBUTE_UPDATE = "ATTRIBUTE_UPDATE";
export const CASE_LIFECYCLE = "CASE_LIFECYCLE";
export const CASE_CREATED = "CASE_CREATED";
export const INTEGRATION = "INTEGRATION";
export const NOTEBOOK_ADDED = "NOTEBOOK_ADDED";
export const AUTO_CLOSED = "AUTO_CLOSED";
export const PROJECT_UPDATED = "PROJECT_UPDATED";
export const EC_SIGNALS_DELETED = "EC_SIGNALS_DELETED";
export const CUSTOM = "CUSTOM";
export const RECOMMENDATION_ERROR_TRACKING_FIX =
  "RECOMMENDATION_ERROR_TRACKING_FIX";
export const CASE_LINK_AFFECTED = "CASE_LINK_AFFECTED";
export const CASE_MERGED = "CASE_MERGED";
export const CUSTOM_ATTRIBUTE_UPDATED = "CUSTOM_ATTRIBUTE_UPDATED";
export const ATTACHMENT = "ATTACHMENT";
export const REVIEW_DECISIONS_REQUESTED = "REVIEW_DECISIONS_REQUESTED";
export const REVIEW_DECISION_RESOLVED = "REVIEW_DECISION_RESOLVED";
export const REVIEW_DELETED = "REVIEW_DELETED";
export const REVIEW_UPDATED = "REVIEW_UPDATED";
export const AGENT_SESSION_STARTED = "AGENT_SESSION_STARTED";
