/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * The action taken when the exclusion filter matches. When set to `monitor`, security traces are emitted but the
 * requests are not blocked. By default, security traces are not emitted and the requests are not blocked.
 * A `monitor` exclusion filter can match only on `ip_list`: it cannot have `path_glob`, `parameters`,
 * `rules_target`, `conditions`, or `inputs`.
 */

export type ApplicationSecurityWafExclusionFilterOnMatch =
  | typeof MONITOR
  | UnparsedObject;
export const MONITOR = "monitor";
