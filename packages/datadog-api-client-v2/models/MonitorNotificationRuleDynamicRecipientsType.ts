/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * How owners are resolved: `team` routes to the teams in the alert's `team` tag,
 * and `service` routes to the owners of the service in the alert's `service` tag.
 */

export type MonitorNotificationRuleDynamicRecipientsType =
  | typeof TEAM
  | typeof SERVICE
  | UnparsedObject;
export const TEAM = "team";
export const SERVICE = "service";
