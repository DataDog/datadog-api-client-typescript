/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * Notification context associated with the feedback.
 * - `blocking`: A blocking gate evaluation failure.
 * - `dry_run`: A gate evaluated in dry-run mode.
 * - `shadow`: A shadow rule evaluation.
 * - `dry_run_rule_failure`: A dry-run rule failure on an evaluation where the gate itself did not fail.
 */

export type DeploymentGateFeedbackNotificationKind =
  | typeof BLOCKING
  | typeof DRY_RUN
  | typeof SHADOW
  | typeof DRY_RUN_RULE_FAILURE
  | UnparsedObject;
export const BLOCKING = "blocking";
export const DRY_RUN = "dry_run";
export const SHADOW = "shadow";
export const DRY_RUN_RULE_FAILURE = "dry_run_rule_failure";
