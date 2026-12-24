/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { GraphTargetNodeType } from "./GraphTargetNodeType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Targets a specific step in a funnel analysis for FormulaGraphQuery `compute` or `group_by`.
 * Used for both user journey and APM trace queries.
 * Example: For funnel analysis, compute the conversion rate for a single step, such as the "Add to Cart" step in an e-commerce funnel.
 */
export class GraphTargetNode {
  /**
   * Type discriminator.
   */
  "type": GraphTargetNodeType;
  /**
   * Value.
   */
  "value": string;

  /**
   * @ignore
   */
  "_unparsed"?: boolean;

  /**
   * @ignore
   */
  static readonly attributeTypeMap: AttributeTypeMap = {
    type: {
      baseName: "type",
      type: "GraphTargetNodeType",
      required: true,
    },
    value: {
      baseName: "value",
      type: "string",
      required: true,
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return GraphTargetNode.attributeTypeMap;
  }

  public constructor() {}
}
