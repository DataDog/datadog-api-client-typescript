import { AttributeTypeMap } from "@datadog/datadog-api-client-core";

import { RecommendationsAggregateResponseAttributes } from "./RecommendationsAggregateResponseAttributes";
import { RecommendationsAggregateResponseDataType } from "./RecommendationsAggregateResponseDataType";

/**
 * JSON:API resource holding the aggregation results.
 */
export class RecommendationsAggregateResponseData {
  /**
   * The aggregation results.
   */
  "attributes": RecommendationsAggregateResponseAttributes;
  /**
   * The filter expression that was applied.
   */
  "id": string;
  /**
   * Cost recommendations aggregate resource type.
   */
  "type": RecommendationsAggregateResponseDataType;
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
      type: "RecommendationsAggregateResponseAttributes",
      required: true,
    },
    id: {
      baseName: "id",
      type: "string",
      required: true,
    },
    type: {
      baseName: "type",
      type: "RecommendationsAggregateResponseDataType",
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
    return RecommendationsAggregateResponseData.attributeTypeMap;
  }

  public constructor() {}
}
