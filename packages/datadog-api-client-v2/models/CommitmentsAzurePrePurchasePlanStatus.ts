/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * Status of an Azure pre-purchase plan. `null` when the expiration date is unknown.
 */

export type CommitmentsAzurePrePurchasePlanStatus =
  | typeof ACTIVE
  | typeof EXPIRED
  | UnparsedObject;
export const ACTIVE = "active";
export const EXPIRED = "expired";
