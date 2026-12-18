/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * Whether the rule still lines up with the public pricing catalog.
 * `active` rules price matching spans. `unmatched` rules name a provider or model that is no
 * longer in the catalog. The rule is kept, but no span resolves to it.
 * `custom_model` rules don't depend on the catalog, so they are always `active`.
 */

export type LLMObsCustomPricingRuleStatus =
  | typeof ACTIVE
  | typeof UNMATCHED
  | UnparsedObject;
export const ACTIVE = "active";
export const UNMATCHED = "unmatched";
