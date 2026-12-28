/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { LLMObsCustomPricingModelMatch } from "./LLMObsCustomPricingModelMatch";
import { LLMObsCustomPricingRuleKind } from "./LLMObsCustomPricingRuleKind";
import { LLMObsCustomPricingRuleStatus } from "./LLMObsCustomPricingRuleStatus";
import { LLMObsCustomPricingServiceTier } from "./LLMObsCustomPricingServiceTier";
import { LLMObsCustomPricingTier } from "./LLMObsCustomPricingTier";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Attributes of a stored custom pricing rule. A rate that is `null` isn't set by the rule,
 * so spans fall back to the next matching rule or the public rate.
 */
export class LLMObsCustomPricingRuleAttributes {
  /**
   * Whether the multiplier also applies to tool call rates.
   */
  "appliesToTools": boolean;
  /**
   * Cached audio input rate, in USD per 1M tokens.
   */
  "cacheAudioReadMtok": number | null;
  /**
   * Cached image input rate, in USD per 1M tokens.
   */
  "cacheImageReadMtok": number | null;
  /**
   * Cache-read input rate, in USD per 1M tokens.
   */
  "cacheReadInputMtok": number | null;
  /**
   * Cache-write input rate, in USD per 1M tokens.
   */
  "cacheWriteMtok": number | null;
  /**
   * When the rule was created.
   */
  "createdAt": Date;
  /**
   * UUID of the user who created the rule.
   */
  "createdBy": string;
  /**
   * Long-context tiers, in strictly increasing `min_input_tokens` order. At most 10 tiers.
   * Only allowed on `custom_catalog_rates` and `custom_model` rules.
   */
  "extraTiers": Array<LLMObsCustomPricingTier>;
  /**
   * Audio input rate, in USD per 1M tokens.
   */
  "inputAudioMtok": number | null;
  /**
   * Image input rate, in USD per 1M tokens.
   */
  "inputImageMtok": number | null;
  /**
   * The lowercase model ID. `null` on `multiplier_for_provider` rules.
   */
  "modelId": string | null;
  /**
   * Additional model names that a `custom_model` rule applies to. Set exactly one key:
   * `equals`, `starts_with`, `ends_with`, or `contains` with a non-empty string, or `or`
   * with a flat list of those conditions. Regular expressions, `and`, and nested `or`
   * are not supported. The compact JSON must be at most 1 KiB.
   * Only allowed on `custom_model` rules.
   */
  "modelMatch": LLMObsCustomPricingModelMatch | null;
  /**
   * Factor applied to the public rates. Set on multiplier rules only.
   */
  "multiplier": number | null;
  /**
   * Non-cached input rate, in USD per 1M tokens.
   */
  "nonCachedInputMtok": number | null;
  /**
   * Audio output rate, in USD per 1M tokens.
   */
  "outputAudioMtok": number | null;
  /**
   * Image output rate, in USD per 1M tokens.
   */
  "outputImageMtok": number | null;
  /**
   * Output rate, in USD per 1M tokens.
   */
  "outputMtok": number | null;
  /**
   * The lowercase provider ID.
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
  "serviceTier": LLMObsCustomPricingServiceTier;
  /**
   * Whether the rule still lines up with the public pricing catalog.
   * `active` rules price matching spans. `unmatched` rules name a provider or model that is no
   * longer in the catalog. The rule is kept, but no span resolves to it.
   * `custom_model` rules don't depend on the catalog, so they are always `active`.
   */
  "status": LLMObsCustomPricingRuleStatus;
  /**
   * Storage search rate, in USD per 1,000 calls.
   */
  "storageSearchKcall": number | null;
  /**
   * When the rule was last updated.
   */
  "updatedAt": Date;
  /**
   * UUID of the user who last updated the rule.
   */
  "updatedBy": string;
  /**
   * Warnings about the rule, returned on create and update only. For example, the API returns a warning
   * for a `custom_model` rule whose ID the catalog prices as another model, or for a `custom_catalog_rates`
   * rule that sets base rates without `extra_tiers` on a model with public long-context tiers.
   */
  "warnings"?: Array<string>;
  /**
   * Web search rate, in USD per 1,000 calls.
   */
  "webSearchKcall": number | null;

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
      required: true,
    },
    cacheAudioReadMtok: {
      baseName: "cache_audio_read_mtok",
      type: "number",
      required: true,
      format: "double",
    },
    cacheImageReadMtok: {
      baseName: "cache_image_read_mtok",
      type: "number",
      required: true,
      format: "double",
    },
    cacheReadInputMtok: {
      baseName: "cache_read_input_mtok",
      type: "number",
      required: true,
      format: "double",
    },
    cacheWriteMtok: {
      baseName: "cache_write_mtok",
      type: "number",
      required: true,
      format: "double",
    },
    createdAt: {
      baseName: "created_at",
      type: "Date",
      required: true,
      format: "date-time",
    },
    createdBy: {
      baseName: "created_by",
      type: "string",
      required: true,
      format: "uuid",
    },
    extraTiers: {
      baseName: "extra_tiers",
      type: "Array<LLMObsCustomPricingTier>",
      required: true,
    },
    inputAudioMtok: {
      baseName: "input_audio_mtok",
      type: "number",
      required: true,
      format: "double",
    },
    inputImageMtok: {
      baseName: "input_image_mtok",
      type: "number",
      required: true,
      format: "double",
    },
    modelId: {
      baseName: "model_id",
      type: "string",
      required: true,
    },
    modelMatch: {
      baseName: "model_match",
      type: "LLMObsCustomPricingModelMatch",
      required: true,
    },
    multiplier: {
      baseName: "multiplier",
      type: "number",
      required: true,
      format: "double",
    },
    nonCachedInputMtok: {
      baseName: "non_cached_input_mtok",
      type: "number",
      required: true,
      format: "double",
    },
    outputAudioMtok: {
      baseName: "output_audio_mtok",
      type: "number",
      required: true,
      format: "double",
    },
    outputImageMtok: {
      baseName: "output_image_mtok",
      type: "number",
      required: true,
      format: "double",
    },
    outputMtok: {
      baseName: "output_mtok",
      type: "number",
      required: true,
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
      required: true,
    },
    status: {
      baseName: "status",
      type: "LLMObsCustomPricingRuleStatus",
      required: true,
    },
    storageSearchKcall: {
      baseName: "storage_search_kcall",
      type: "number",
      required: true,
      format: "double",
    },
    updatedAt: {
      baseName: "updated_at",
      type: "Date",
      required: true,
      format: "date-time",
    },
    updatedBy: {
      baseName: "updated_by",
      type: "string",
      required: true,
      format: "uuid",
    },
    warnings: {
      baseName: "warnings",
      type: "Array<string>",
    },
    webSearchKcall: {
      baseName: "web_search_kcall",
      type: "number",
      required: true,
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
    return LLMObsCustomPricingRuleAttributes.attributeTypeMap;
  }

  public constructor() {}
}
