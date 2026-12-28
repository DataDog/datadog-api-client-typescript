/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { LLMObsCustomPricingModelMatch } from "./LLMObsCustomPricingModelMatch";
import { LLMObsCustomPricingRuleKind } from "./LLMObsCustomPricingRuleKind";
import { LLMObsCustomPricingServiceTier } from "./LLMObsCustomPricingServiceTier";
import { LLMObsCustomPricingTier } from "./LLMObsCustomPricingTier";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Attributes of a new custom pricing rule. Rate fields are in USD per 1M tokens (`*_mtok`)
 * or USD per 1,000 calls (`*_kcall`), between 0 and 5000. A rate left out isn't set by the rule,
 * so spans fall back to the next matching rule or the public rate.
 */
export class LLMObsCustomPricingRuleCreateAttributes {
  /**
   * Whether the multiplier also applies to tool call rates. Only allowed on multiplier rules.
   */
  "appliesToTools"?: boolean;
  /**
   * Cached audio input rate, in USD per 1M tokens.
   */
  "cacheAudioReadMtok"?: number;
  /**
   * Cached image input rate, in USD per 1M tokens.
   */
  "cacheImageReadMtok"?: number;
  /**
   * Cache-read input rate, in USD per 1M tokens.
   */
  "cacheReadInputMtok"?: number;
  /**
   * Cache-write input rate, in USD per 1M tokens.
   */
  "cacheWriteMtok"?: number;
  /**
   * Long-context tiers, in strictly increasing `min_input_tokens` order. At most 10 tiers.
   * Only allowed on `custom_catalog_rates` and `custom_model` rules.
   */
  "extraTiers"?: Array<LLMObsCustomPricingTier>;
  /**
   * Audio input rate, in USD per 1M tokens.
   */
  "inputAudioMtok"?: number;
  /**
   * Image input rate, in USD per 1M tokens.
   */
  "inputImageMtok"?: number;
  /**
   * The model ID, stored lowercase. Required on every rule type except `multiplier_for_provider`,
   * where it must not be set. Catalog rules must name a model in the public catalog.
   * A `custom_model` rule must not use the ID of a catalog model.
   */
  "modelId"?: string;
  /**
   * Additional model names that a `custom_model` rule applies to. Set exactly one key:
   * `equals`, `starts_with`, `ends_with`, or `contains` with a non-empty string, or `or`
   * with a flat list of those conditions. Regular expressions, `and`, and nested `or`
   * are not supported. The compact JSON must be at most 1 KiB.
   * Only allowed on `custom_model` rules.
   */
  "modelMatch"?: LLMObsCustomPricingModelMatch;
  /**
   * Factor applied to the public rates. Required on multiplier rules, where it must be
   * greater than 0 and at most 50. Not allowed on other rule types.
   */
  "multiplier"?: number;
  /**
   * Non-cached input rate, in USD per 1M tokens. Required on `custom_model` rules.
   */
  "nonCachedInputMtok"?: number;
  /**
   * Audio output rate, in USD per 1M tokens.
   */
  "outputAudioMtok"?: number;
  /**
   * Image output rate, in USD per 1M tokens.
   */
  "outputImageMtok"?: number;
  /**
   * Output rate, in USD per 1M tokens. Required on `custom_model` rules.
   */
  "outputMtok"?: number;
  /**
   * The model provider ID, stored lowercase. Catalog rules must name a provider in the
   * public catalog.
   */
  "providerId": string;
  /**
   * How the rule prices spans.
   * `multiplier_for_model` scales the public rates of one catalog model.
   * `multiplier_for_provider` scales the public rates of every catalog model from a provider.
   * `custom_catalog_rates` overrides some or all public rates of a catalog model.
   * `custom_model` prices a model that is not in the public catalog.
   */
  "ruleType": LLMObsCustomPricingRuleKind;
  /**
   * The provider service tier the rule applies to. Only `standard` is supported.
   */
  "serviceTier"?: LLMObsCustomPricingServiceTier;
  /**
   * Storage search rate, in USD per 1,000 calls.
   */
  "storageSearchKcall"?: number;
  /**
   * Web search rate, in USD per 1,000 calls.
   */
  "webSearchKcall"?: number;

  /**
   * A container for additional, undeclared properties.
   * This is a holder for any undeclared properties as specified with
   * the 'additionalProperties' keyword in the OAS document.
   */
  "additionalProperties"?: { [key: string]: any };

  /**
   * @ignore
   */
  "_unparsed"?: boolean;

  /**
   * @ignore
   */
  static readonly attributeTypeMap: AttributeTypeMap = {
    appliesToTools: {
      baseName: "applies_to_tools",
      type: "boolean",
    },
    cacheAudioReadMtok: {
      baseName: "cache_audio_read_mtok",
      type: "number",
      format: "double",
    },
    cacheImageReadMtok: {
      baseName: "cache_image_read_mtok",
      type: "number",
      format: "double",
    },
    cacheReadInputMtok: {
      baseName: "cache_read_input_mtok",
      type: "number",
      format: "double",
    },
    cacheWriteMtok: {
      baseName: "cache_write_mtok",
      type: "number",
      format: "double",
    },
    extraTiers: {
      baseName: "extra_tiers",
      type: "Array<LLMObsCustomPricingTier>",
    },
    inputAudioMtok: {
      baseName: "input_audio_mtok",
      type: "number",
      format: "double",
    },
    inputImageMtok: {
      baseName: "input_image_mtok",
      type: "number",
      format: "double",
    },
    modelId: {
      baseName: "model_id",
      type: "string",
    },
    modelMatch: {
      baseName: "model_match",
      type: "LLMObsCustomPricingModelMatch",
    },
    multiplier: {
      baseName: "multiplier",
      type: "number",
      format: "double",
    },
    nonCachedInputMtok: {
      baseName: "non_cached_input_mtok",
      type: "number",
      format: "double",
    },
    outputAudioMtok: {
      baseName: "output_audio_mtok",
      type: "number",
      format: "double",
    },
    outputImageMtok: {
      baseName: "output_image_mtok",
      type: "number",
      format: "double",
    },
    outputMtok: {
      baseName: "output_mtok",
      type: "number",
      format: "double",
    },
    providerId: {
      baseName: "provider_id",
      type: "string",
      required: true,
    },
    ruleType: {
      baseName: "rule_type",
      type: "LLMObsCustomPricingRuleKind",
      required: true,
    },
    serviceTier: {
      baseName: "service_tier",
      type: "LLMObsCustomPricingServiceTier",
    },
    storageSearchKcall: {
      baseName: "storage_search_kcall",
      type: "number",
      format: "double",
    },
    webSearchKcall: {
      baseName: "web_search_kcall",
      type: "number",
      format: "double",
    },
    additionalProperties: {
      baseName: "additionalProperties",
      type: "{ [key: string]: any; }",
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return LLMObsCustomPricingRuleCreateAttributes.attributeTypeMap;
  }

  public constructor() {}
}
