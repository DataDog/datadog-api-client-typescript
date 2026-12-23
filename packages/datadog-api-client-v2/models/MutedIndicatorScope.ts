/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * Where the indicator is muted: `global` for the Datadog known-good list, `org` for
 * indicators muted by the organization, or `all` when both apply. To filter for `all`
 * rows, query `scope:global AND scope:org`.
 */

export type MutedIndicatorScope =
  | typeof ALL
  | typeof GLOBAL
  | typeof ORG
  | UnparsedObject;
export const ALL = "all";
export const GLOBAL = "global";
export const ORG = "org";
