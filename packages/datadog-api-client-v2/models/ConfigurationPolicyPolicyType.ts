/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * The kind of requirement the configuration policy enforces. `notification_profile` checks responders' notification rules.
 */

export type ConfigurationPolicyPolicyType =
  | typeof NOTIFICATION_PROFILE
  | UnparsedObject;
export const NOTIFICATION_PROFILE = "notification_profile";
