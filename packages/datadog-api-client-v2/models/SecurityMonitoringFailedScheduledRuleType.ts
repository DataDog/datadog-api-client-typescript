/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * The failing scheduled rule resource type.
 */

export type SecurityMonitoringFailedScheduledRuleType =
  | typeof FAILED_SCHEDULED_RULE
  | UnparsedObject;
export const FAILED_SCHEDULED_RULE = "failed_scheduled_rule";
