/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * How the rule prices spans.
 * `multiplier_for_model` scales the public rates of one catalog model.
 * `multiplier_for_provider` scales the public rates of every catalog model from a provider.
 * `custom_catalog_rates` overrides some or all public rates of a catalog model.
 * `custom_model` prices a model that is not in the public catalog.
 */

export type LLMObsCustomPricingRuleKind =
  | typeof MULTIPLIER_FOR_MODEL
  | typeof MULTIPLIER_FOR_PROVIDER
  | typeof CUSTOM_CATALOG_RATES
  | typeof CUSTOM_MODEL
  | UnparsedObject;
export const MULTIPLIER_FOR_MODEL = "multiplier_for_model";
export const MULTIPLIER_FOR_PROVIDER = "multiplier_for_provider";
export const CUSTOM_CATALOG_RATES = "custom_catalog_rates";
export const CUSTOM_MODEL = "custom_model";
