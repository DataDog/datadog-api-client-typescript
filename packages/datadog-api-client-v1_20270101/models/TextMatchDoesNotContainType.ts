/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * Type discriminator.
 */

export type TextMatchDoesNotContainType =
  | typeof DOES_NOT_CONTAIN
  | UnparsedObject;
export const DOES_NOT_CONTAIN = "does_not_contain";
