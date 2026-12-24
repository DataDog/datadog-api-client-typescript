/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { ChangeDurationCustomTimeframe } from "./ChangeDurationCustomTimeframe";
import { ChangeDurationType } from "./ChangeDurationType";

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * Specifies the duration of the comparison period used to retrieve past data.
 * This defines how far back in time the comparison should look.
 *
 * If the `type` is set to `'custom_timeframe'`, then the `custom_timeframe` field
 * must also be provided to define the specific comparison range.
 */

export type ChangeDuration =
  | ChangeDurationCustomTimeframe
  | ChangeDurationType
  | UnparsedObject;
