/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { AttributeTypeMap, Int64 } from "../../datadog-api-client-common/util";

/**
 * Public rates of a catalog model for an input token range. A rate that is `null` isn't
 * defined in the catalog.
 */
export class LLMObsCustomPricingCatalogTier {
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
   * Audio input rate, in USD per 1M tokens.
   */
  "inputAudioMtok": number | null;
  /**
   * Image input rate, in USD per 1M tokens.
   */
  "inputImageMtok": number | null;
  /**
   * The input token count up to which the tier applies. `null` for the last tier.
   */
  "maxInputTokens": Int64 | null;
  /**
   * The input token count from which the tier applies.
   */
  "minInputTokens": Int64;
  /**
   * Non-cached input rate, in USD per 1M tokens.
   */
  "nonCachedInputMtok": number;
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
  "outputMtok": number;
  /**
   * Storage search rate, in USD per 1,000 calls.
   */
  "storageSearchKcall": number | null;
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
    maxInputTokens: {
      baseName: "max_input_tokens",
      type: "number",
      required: true,
      format: "int64",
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
    storageSearchKcall: {
      baseName: "storage_search_kcall",
      type: "number",
      required: true,
      format: "double",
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
    return LLMObsCustomPricingCatalogTier.attributeTypeMap;
  }

  public constructor() {}
}
