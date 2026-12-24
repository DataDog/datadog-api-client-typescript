/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { ScalarFormulaOrderBy } from "./ScalarFormulaOrderBy";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Scalar Formula Sort.
 */
export class ScalarFormulaSort {
  /**
   * Count.
   */
  "count"?: number;
  /**
   * Number of sorted rows to skip before taking `count` rows, for stateless pagination
   */
  "offset"?: number;
  /**
   * Order by.
   */
  "orderBy"?: Array<ScalarFormulaOrderBy>;

  /**
   * @ignore
   */
  "_unparsed"?: boolean;

  /**
   * @ignore
   */
  static readonly attributeTypeMap: AttributeTypeMap = {
    count: {
      baseName: "count",
      type: "number",
      format: "double",
    },
    offset: {
      baseName: "offset",
      type: "number",
      format: "double",
    },
    orderBy: {
      baseName: "order_by",
      type: "Array<ScalarFormulaOrderBy>",
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return ScalarFormulaSort.attributeTypeMap;
  }

  public constructor() {}
}
