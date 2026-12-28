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
 * Fields to change on a custom pricing rule, applied as a JSON merge patch: a field left out
 * keeps its value, and `null` clears it. `rule_type`, `provider_id`, `model_id`, and
 * `service_tier` can't change; if sent, they must match the stored rule. A provider-wide rule
 * has no `model_id`, so only an omitted `model_id` or `null` matches it.
 */
export class LLMObsCustomPricingRuleUpdateAttributes {
  /**
   * Whether the multiplier also applies to tool call rates. `null` sets it to `false`.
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
   * Replaces the rule's tiers; `null` removes them.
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
   * The rule's model ID. Can't change.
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
   * Factor applied to the public rates, greater than 0 and at most 50.
   */
  "multiplier"?: number;
  /**
   * Non-cached input rate, in USD per 1M tokens.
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
   * Output rate, in USD per 1M tokens.
   */
  "outputMtok"?: number;
  /**
   * The rule's provider ID. Can't change.
   */
  "providerId"?: string;
  /**
   * How the rule prices spans.
   * `multiplier_for_model` scales the public rates of one catalog model.
   * `multiplier_for_provider` scales the public rates of every catalog model from a provider.
   * `custom_catalog_rates` overrides some or all public rates of a catalog model.
   * `custom_model` prices a model that is not in the public catalog.
   */
  "ruleType"?: LLMObsCustomPricingRuleKind;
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
    },
    ruleType: {
      baseName: "rule_type",
      type: "LLMObsCustomPricingRuleKind",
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
    return LLMObsCustomPricingRuleUpdateAttributes.attributeTypeMap;
  }

  public constructor() {}
}
