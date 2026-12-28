/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * The provider service tier the rule applies to. Only `standard` is supported.
 */

export type LLMObsCustomPricingServiceTier = typeof STANDARD | UnparsedObject;
export const STANDARD = "standard";
