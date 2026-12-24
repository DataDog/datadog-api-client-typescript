/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { ScatterplotBackendAxisRequest } from "./ScatterplotBackendAxisRequest";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Scatterplot Requests Variant1.
 */
export class ScatterplotRequestsVariant1 {
  /**
   * Scatterplot Backend Axis Request.
   */
  "x": ScatterplotBackendAxisRequest;
  /**
   * Scatterplot Backend Axis Request.
   */
  "y": ScatterplotBackendAxisRequest;

  /**
   * @ignore
   */
  "_unparsed"?: boolean;

  /**
   * @ignore
   */
  static readonly attributeTypeMap: AttributeTypeMap = {
    x: {
      baseName: "x",
      type: "ScatterplotBackendAxisRequest",
      required: true,
    },
    y: {
      baseName: "y",
      type: "ScatterplotBackendAxisRequest",
      required: true,
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return ScatterplotRequestsVariant1.attributeTypeMap;
  }

  public constructor() {}
}
