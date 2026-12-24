/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * Issues search persona filter.
 * While we unified the issues search by returning issues regardless of track,
 * We should still be able to serve each individual persona with the Data they understand
 * eg. by applying browser, widget renders only issues related to/from browser.
 */

export type IssueStreamPersona =
  | typeof ALL
  | typeof BROWSER
  | typeof MOBILE
  | typeof BACKEND
  | typeof AGENT
  | UnparsedObject;
export const ALL = "all";
export const BROWSER = "browser";
export const MOBILE = "mobile";
export const BACKEND = "backend";
export const AGENT = "agent";
