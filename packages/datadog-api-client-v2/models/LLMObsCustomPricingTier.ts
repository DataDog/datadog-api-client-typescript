/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { AttributeTypeMap, Int64 } from "../../datadog-api-client-common/util";

/**
 * Rates that apply from `min_input_tokens` input tokens up to the next tier.
 * A rate left out is not set by the tier. Set at least one rate.
 */
export class LLMObsCustomPricingTier {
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
   * Audio input rate, in USD per 1M tokens.
   */
  "inputAudioMtok"?: number;
  /**
   * Image input rate, in USD per 1M tokens.
   */
  "inputImageMtok"?: number;
  /**
   * The input token count from which the tier applies. Must be greater than 0
   * and greater than the previous tier's `min_input_tokens`.
   */
  "minInputTokens": Int64;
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
    minInputTokens: {
      baseName: "min_input_tokens",
      type: "number",
      required: true,
      format: "int64",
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
    return LLMObsCustomPricingTier.attributeTypeMap;
  }

  public constructor() {}
}
