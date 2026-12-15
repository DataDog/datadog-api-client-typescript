import { AttributeTypeMap } from "@datadog/datadog-api-client-core";

import { RecommendationsAggregateRequestAttributes } from "./RecommendationsAggregateRequestAttributes";
import { RecommendationsAggregateRequestDataType } from "./RecommendationsAggregateRequestDataType";

/**
 * JSON:API resource for a cost recommendations aggregate request.
 */
export class RecommendationsAggregateRequestData {
  /**
   * The recommendations to aggregate, and what to compute over them.
   */
  "attributes": RecommendationsAggregateRequestAttributes;
  /**
   * Cost recommendations aggregate request resource type.
   */
  "type": RecommendationsAggregateRequestDataType;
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
      type: "RecommendationsAggregateRequestAttributes",
      required: true,
    },
    type: {
      baseName: "type",
      type: "RecommendationsAggregateRequestDataType",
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
    return RecommendationsAggregateRequestData.attributeTypeMap;
  }

  public constructor() {}
}
