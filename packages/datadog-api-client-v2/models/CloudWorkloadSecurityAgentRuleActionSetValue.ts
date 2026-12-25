/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * The value of the set action. An array of strings sets a list of values.
 */

export type CloudWorkloadSecurityAgentRuleActionSetValue =
  | string
  | number
  | boolean
  | Array<string>
  | UnparsedObject;
