/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * Type of application to search errors from: `BROWSER`, `MOBILE`, `BACKEND`, `AGENT` for Agent Observability,
 * or `ALL`. Unlike `track`, `persona` also matches errors sent directly to Error Tracking.
 * Specify `track` or `persona`. If you specify both, the search uses `track`.
 */

export type IssuesSearchRequestDataAttributesPersona =
  | typeof ALL
  | typeof BROWSER
  | typeof MOBILE
  | typeof BACKEND
  | typeof AGENT
  | UnparsedObject;
export const ALL = "ALL";
export const BROWSER = "BROWSER";
export const MOBILE = "MOBILE";
export const BACKEND = "BACKEND";
export const AGENT = "AGENT";
