/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * The type of action to take when the WAF custom rule blocks a request.
 */

export type ApplicationSecurityWafCustomRuleActionAction =
  | typeof REDIRECT_REQUEST
  | typeof BLOCK_REQUEST
  | typeof BLOCK_BY_AUTH
  | UnparsedObject;
export const REDIRECT_REQUEST = "redirect_request";
export const BLOCK_REQUEST = "block_request";
export const BLOCK_BY_AUTH = "block_by_auth";
