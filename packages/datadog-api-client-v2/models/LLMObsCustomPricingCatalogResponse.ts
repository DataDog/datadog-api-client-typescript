/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { LLMObsCustomPricingCatalogMeta } from "./LLMObsCustomPricingCatalogMeta";
import { LLMObsCustomPricingCatalogModelData } from "./LLMObsCustomPricingCatalogModelData";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Response containing a page of public catalog models.
 */
export class LLMObsCustomPricingCatalogResponse {
  /**
   * The page of matching catalog models.
   */
  "data": Array<LLMObsCustomPricingCatalogModelData>;
  /**
   * Pagination metadata of a catalog search.
   */
  "meta": LLMObsCustomPricingCatalogMeta;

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
    data: {
      baseName: "data",
      type: "Array<LLMObsCustomPricingCatalogModelData>",
      required: true,
    },
    meta: {
      baseName: "meta",
      type: "LLMObsCustomPricingCatalogMeta",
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
    return LLMObsCustomPricingCatalogResponse.attributeTypeMap;
  }

  public constructor() {}
}
