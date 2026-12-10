/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { RecommendationsAggregateRequestAttributes } from "./RecommendationsAggregateRequestAttributes";
import { RecommendationsAggregateRequestDataType } from "./RecommendationsAggregateRequestDataType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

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
