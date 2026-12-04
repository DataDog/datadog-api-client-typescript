/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * Type of the life cycle event.
 */

export type IssueLifecycleEventType =
  | typeof ERROR_TRACKING_ISSUE_STATE_CHANGE
  | UnparsedObject;
export const ERROR_TRACKING_ISSUE_STATE_CHANGE =
  "error_tracking_issue_state_change";
