/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * Indicates that the resource is of type `configuration_policy_violation_groups`.
 */

export type ConfigurationPolicyViolationGroupType =
  | typeof CONFIGURATION_POLICY_VIOLATION_GROUPS
  | UnparsedObject;
export const CONFIGURATION_POLICY_VIOLATION_GROUPS =
  "configuration_policy_violation_groups";
