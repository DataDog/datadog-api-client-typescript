/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { ApmRecommendationsStreamGroupByType } from "./ApmRecommendationsStreamGroupByType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Apm Recommendations Stream Group By.
 */
export class ApmRecommendationsStreamGroupBy {
  /**
   * The Software Catalog tag key.
   */
  "key": string;
  /**
   * Type discriminator.
   */
  "type": ApmRecommendationsStreamGroupByType;

  /**
   * @ignore
   */
  "_unparsed"?: boolean;

  /**
   * @ignore
   */
  static readonly attributeTypeMap: AttributeTypeMap = {
    key: {
      baseName: "key",
      type: "string",
      required: true,
    },
    type: {
      baseName: "type",
      type: "ApmRecommendationsStreamGroupByType",
      required: true,
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return ApmRecommendationsStreamGroupBy.attributeTypeMap;
  }

  public constructor() {}
}
