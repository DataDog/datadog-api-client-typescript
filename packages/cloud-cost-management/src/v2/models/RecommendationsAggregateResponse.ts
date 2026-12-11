import { AttributeTypeMap } from "@datadog/datadog-api-client-core";

import { RecommendationsAggregateResponseData } from "./RecommendationsAggregateResponseData";
import { RecommendationsAggregateResponseMeta } from "./RecommendationsAggregateResponseMeta";

/**
 * Aggregated cost recommendations.
 */
export class RecommendationsAggregateResponse {
  /**
   * JSON:API resource holding the aggregation results.
   */
  "data": RecommendationsAggregateResponseData;
  /**
   * Metadata about the aggregation.
   */
  "meta": RecommendationsAggregateResponseMeta;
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
      type: "RecommendationsAggregateResponseData",
      required: true,
    },
    meta: {
      baseName: "meta",
      type: "RecommendationsAggregateResponseMeta",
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
    return RecommendationsAggregateResponse.attributeTypeMap;
  }

  public constructor() {}
}
