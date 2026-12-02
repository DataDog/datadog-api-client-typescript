/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { RUMRetentionFilterRecommendationAttributes } from "./RUMRetentionFilterRecommendationAttributes";
import { RUMRetentionFilterRecommendationType } from "./RUMRetentionFilterRecommendationType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * A suggested RUM retention filter.
 */
export class RUMRetentionFilterRecommendation {
  /**
   * The filter configuration and coverage information for a recommendation.
   */
  "attributes": RUMRetentionFilterRecommendationAttributes;
  /**
   * The identifier of the recommendation.
   */
  "id": string;
  /**
   * The resource type for a RUM retention filter recommendation.
   */
  "type": RUMRetentionFilterRecommendationType;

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
      type: "RUMRetentionFilterRecommendationAttributes",
      required: true,
    },
    id: {
      baseName: "id",
      type: "string",
      required: true,
      format: "uuid",
    },
    type: {
      baseName: "type",
      type: "RUMRetentionFilterRecommendationType",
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
    return RUMRetentionFilterRecommendation.attributeTypeMap;
  }

  public constructor() {}
}
