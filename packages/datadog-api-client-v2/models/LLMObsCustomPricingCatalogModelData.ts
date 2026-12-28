/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { LLMObsCustomPricingCatalogModelAttributes } from "./LLMObsCustomPricingCatalogModelAttributes";
import { LLMObsCustomPricingCatalogModelType } from "./LLMObsCustomPricingCatalogModelType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * A public catalog model.
 */
export class LLMObsCustomPricingCatalogModelData {
  /**
   * A public catalog model's rates, with the organization's rules that apply to it.
   */
  "attributes": LLMObsCustomPricingCatalogModelAttributes;
  /**
   * The catalog model ID, formatted as `<provider_id>/<model_id>`.
   */
  "id": string;
  /**
   * Resource type of a custom pricing catalog model.
   */
  "type": LLMObsCustomPricingCatalogModelType;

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
    attributes: {
      baseName: "attributes",
      type: "LLMObsCustomPricingCatalogModelAttributes",
      required: true,
    },
    id: {
      baseName: "id",
      type: "string",
      required: true,
    },
    type: {
      baseName: "type",
      type: "LLMObsCustomPricingCatalogModelType",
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
    return LLMObsCustomPricingCatalogModelData.attributeTypeMap;
  }

  public constructor() {}
}
