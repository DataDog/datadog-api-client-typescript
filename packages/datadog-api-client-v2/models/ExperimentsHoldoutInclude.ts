/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * Related configuration to include in the holdout response.
 */

export type ExperimentsHoldoutInclude = typeof CONFIGURATION | UnparsedObject;
export const CONFIGURATION = "configuration";
