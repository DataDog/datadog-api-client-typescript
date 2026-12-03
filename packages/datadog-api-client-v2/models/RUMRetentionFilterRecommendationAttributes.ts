/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { RUMRetentionFilterRecommendationCategory } from "./RUMRetentionFilterRecommendationCategory";
import { RUMRetentionFilterRecommendationEventType } from "./RUMRetentionFilterRecommendationEventType";
import { RUMRetentionFilterRecommendationSource } from "./RUMRetentionFilterRecommendationSource";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * The filter configuration and coverage information for a recommendation.
 */
export class RUMRetentionFilterRecommendationAttributes {
  /**
   * The category in which the recommendation is displayed.
   */
  "category": RUMRetentionFilterRecommendationCategory;
  /**
   * The RUM event type that the suggested filter applies to.
   */
  "eventType": RUMRetentionFilterRecommendationEventType;
  /**
   * IDs of existing retention filters that cover this recommendation. Omitted when no filter
   * matches or coverage could not be evaluated. Check `meta.warnings` before concluding that
   * a recommendation is uncovered.
   */
  "matchingRetentionFilterIds"?: Array<string>;
  /**
   * The suggested filter name.
   */
  "name": string;
  /**
   * The suggested filter query.
   */
  "query": string;
  /**
   * The percentage of matching events the recommended filter should retain.
   */
  "sampleRate": number;
  /**
   * Whether the recommendation is static or based on the application's RUM data.
   */
  "source": RUMRetentionFilterRecommendationSource;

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
    category: {
      baseName: "category",
      type: "RUMRetentionFilterRecommendationCategory",
      required: true,
    },
    eventType: {
      baseName: "event_type",
      type: "RUMRetentionFilterRecommendationEventType",
      required: true,
    },
    matchingRetentionFilterIds: {
      baseName: "matching_retention_filter_ids",
      type: "Array<string>",
    },
    name: {
      baseName: "name",
      type: "string",
      required: true,
    },
    query: {
      baseName: "query",
      type: "string",
      required: true,
    },
    sampleRate: {
      baseName: "sample_rate",
      type: "number",
      required: true,
      format: "double",
    },
    source: {
      baseName: "source",
      type: "RUMRetentionFilterRecommendationSource",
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
    return RUMRetentionFilterRecommendationAttributes.attributeTypeMap;
  }

  public constructor() {}
}
