/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * The state of an outcome. `n/a` means the rule has no data for the entity; it cannot be written.
 */

export type OutcomeState =
  | typeof PASS
  | typeof FAIL
  | typeof SKIP
  | typeof NOT_APPLICABLE
  | UnparsedObject;
export const PASS = "pass";
export const FAIL = "fail";
export const SKIP = "skip";
export const NOT_APPLICABLE = "n/a";
