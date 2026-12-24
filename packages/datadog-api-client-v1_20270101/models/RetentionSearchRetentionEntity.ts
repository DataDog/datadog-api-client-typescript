/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * The entity type used to track retention, either users (`@usr.id`) or accounts (`@account.id`).
 * This determines how unique visitors are counted.
 */

export type RetentionSearchRetentionEntity =
  | typeof USR_ID
  | typeof ACCOUNT_ID
  | UnparsedObject;
export const USR_ID = "@usr.id";
export const ACCOUNT_ID = "@account.id";
