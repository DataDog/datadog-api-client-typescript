/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * Indicates that the resource is of type `configuration_policies`.
 */

export type ConfigurationPolicyType =
  | typeof CONFIGURATION_POLICIES
  | UnparsedObject;
export const CONFIGURATION_POLICIES = "configuration_policies";
