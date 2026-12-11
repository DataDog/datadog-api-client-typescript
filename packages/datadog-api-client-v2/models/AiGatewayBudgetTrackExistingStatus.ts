/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * Result of the `track_existing` recount. Present on update responses only when the request sets
 * `track_existing` to `true`. A failed recount leaves the other changes, including a scope change, saved.
 * Retry it with another update.
 */

export type AiGatewayBudgetTrackExistingStatus =
  | typeof SUCCEEDED
  | typeof FAILED
  | UnparsedObject;
export const SUCCEEDED = "succeeded";
export const FAILED = "failed";
