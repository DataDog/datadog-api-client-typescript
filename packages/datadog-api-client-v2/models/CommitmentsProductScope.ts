/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * Whether an Azure request covers a single product or all products.
 */

export type CommitmentsProductScope =
  | typeof SINGLE
  | typeof ALL
  | UnparsedObject;
export const SINGLE = "single";
export const ALL = "all";
