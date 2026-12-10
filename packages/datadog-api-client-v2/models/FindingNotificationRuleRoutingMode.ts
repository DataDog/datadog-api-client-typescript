/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * The routing mode for the notification rule: `manual` sends notifications to the configured targets, `dynamic` sends them to the team attached to the finding.
 */

export type FindingNotificationRuleRoutingMode =
  | typeof MANUAL
  | typeof DYNAMIC
  | UnparsedObject;
export const MANUAL = "manual";
export const DYNAMIC = "dynamic";
