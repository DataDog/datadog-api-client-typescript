import { AttributeTypeMap } from "@datadog/datadog-api-client-core";

import { RecommendationsAggregateBucket } from "./RecommendationsAggregateBucket";

/**
 * The aggregation results.
 */
export class RecommendationsAggregateResponseAttributes {
  /**
   * The buckets, ordered by the first `group_by` field, then by each following field within it. Empty
   * when no recommendation matched.
   */
  "buckets": Array<RecommendationsAggregateBucket>;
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
    buckets: {
      baseName: "buckets",
      type: "Array<RecommendationsAggregateBucket>",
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
    return RecommendationsAggregateResponseAttributes.attributeTypeMap;
  }

  public constructor() {}
}
