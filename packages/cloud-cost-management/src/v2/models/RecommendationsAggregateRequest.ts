import { AttributeTypeMap } from "@datadog/datadog-api-client-core";

import { RecommendationsAggregateRequestData } from "./RecommendationsAggregateRequestData";

/**
 * Request to aggregate cost recommendations.
 */
export class RecommendationsAggregateRequest {
  /**
   * JSON:API resource for a cost recommendations aggregate request.
   */
  "data": RecommendationsAggregateRequestData;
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
      type: "RecommendationsAggregateRequestData",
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
    return RecommendationsAggregateRequest.attributeTypeMap;
  }

  public constructor() {}
}
