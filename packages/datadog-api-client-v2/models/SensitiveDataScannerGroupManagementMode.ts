/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * How the rules of the scanning group are managed. A `managed` group includes every library rule
 * with one of its subscribed rule labels. A `user` group only includes the rules added to it.
 */

export type SensitiveDataScannerGroupManagementMode =
  | typeof MANAGED
  | typeof USER
  | UnparsedObject;
export const MANAGED = "managed";
export const USER = "user";
