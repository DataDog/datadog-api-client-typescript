/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * The notification channel a responder must use to satisfy the configuration policy. `any` accepts every channel.
 */

export type ConfigurationPolicyChannel =
  | typeof ANY
  | typeof SMS
  | typeof EMAIL
  | typeof PUSH
  | typeof VOICE
  | UnparsedObject;
export const ANY = "any";
export const SMS = "sms";
export const EMAIL = "email";
export const PUSH = "push";
export const VOICE = "voice";
