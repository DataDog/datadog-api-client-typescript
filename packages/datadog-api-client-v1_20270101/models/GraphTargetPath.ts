/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { GraphTargetPathType } from "./GraphTargetPathType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Targets a path between two steps in a funnel analysis for FormulaGraphQuery `compute` or `group_by`.
 * Only used for user journey at the moment
 * Example: For funnel analysis compute the drop-off rate between the "Add to Cart" step (start) and the "Checkout" step (end)
 */
export class GraphTargetPath {
  /**
   * End.
   */
  "end"?: string;
  /**
   * Start.
   */
  "start": string;
  /**
   * Type discriminator.
   */
  "type": GraphTargetPathType;

  /**
   * @ignore
   */
  "_unparsed"?: boolean;

  /**
   * @ignore
   */
  static readonly attributeTypeMap: AttributeTypeMap = {
    end: {
      baseName: "end",
      type: "string",
    },
    start: {
      baseName: "start",
      type: "string",
      required: true,
    },
    type: {
      baseName: "type",
      type: "GraphTargetPathType",
      required: true,
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return GraphTargetPath.attributeTypeMap;
  }

  public constructor() {}
}
