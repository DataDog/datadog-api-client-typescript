/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * How violations are grouped. `user_id` returns one group per user listing their teams; `team_id` returns one group per team listing its users.
 */

export type ConfigurationPolicyViolationGroupBy =
  | typeof USER_ID
  | typeof TEAM_ID
  | UnparsedObject;
export const USER_ID = "user_id";
export const TEAM_ID = "team_id";
