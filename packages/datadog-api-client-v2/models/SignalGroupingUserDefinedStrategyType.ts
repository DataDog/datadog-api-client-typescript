/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * The strategy type. Only `user_defined` is accepted.
 */

export type SignalGroupingUserDefinedStrategyType =
  | typeof USER_DEFINED
  | UnparsedObject;
export const USER_DEFINED = "user_defined";
