/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { LLMObsCustomPricingCatalogRule } from "./LLMObsCustomPricingCatalogRule";
import { LLMObsCustomPricingCatalogTier } from "./LLMObsCustomPricingCatalogTier";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * A public catalog model's rates, with the organization's rules that apply to it.
 */
export class LLMObsCustomPricingCatalogModelAttributes {
  /**
   * The catalog model ID, in the catalog's casing.
   */
  "modelId": string;
  /**
   * An organization rule that applies to a catalog model, or `null` if there is none.
   */
  "modelRule": LLMObsCustomPricingCatalogRule | null;
  /**
   * The catalog provider ID.
   */
  "providerId": string;
  /**
   * The provider's display name.
   */
  "providerName": string;
  /**
   * An organization rule that applies to a catalog model, or `null` if there is none.
   */
  "providerRule": LLMObsCustomPricingCatalogRule | null;
  /**
   * The model's public pricing tiers, in increasing `min_input_tokens` order.
   */
  "tiers": Array<LLMObsCustomPricingCatalogTier>;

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
    modelId: {
      baseName: "model_id",
      type: "string",
      required: true,
    },
    modelRule: {
      baseName: "model_rule",
      type: "LLMObsCustomPricingCatalogRule",
      required: true,
    },
    providerId: {
      baseName: "provider_id",
      type: "string",
      required: true,
    },
    providerName: {
      baseName: "provider_name",
      type: "string",
      required: true,
    },
    providerRule: {
      baseName: "provider_rule",
      type: "LLMObsCustomPricingCatalogRule",
      required: true,
    },
    tiers: {
      baseName: "tiers",
      type: "Array<LLMObsCustomPricingCatalogTier>",
      required: true,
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
    return LLMObsCustomPricingCatalogModelAttributes.attributeTypeMap;
  }

  public constructor() {}
}
