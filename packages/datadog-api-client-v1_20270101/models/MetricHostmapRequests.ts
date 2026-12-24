/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { HostmapTileDefFillRequest } from "./HostmapTileDefFillRequest";
import { MetricRequest } from "./MetricRequest";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Requests shape for hostmap widgets backed by metric queries,
 * using fill and size to color and size nodes.
 */
export class MetricHostmapRequests {
  /**
   * Product type for combining the data-specific part of a widget request with the widget-specific part
   */
  "fill"?: HostmapTileDefFillRequest;
  /**
   * Metric Request.
   */
  "size"?: MetricRequest;

  /**
   * @ignore
   */
  "_unparsed"?: boolean;

  /**
   * @ignore
   */
  static readonly attributeTypeMap: AttributeTypeMap = {
    fill: {
      baseName: "fill",
      type: "HostmapTileDefFillRequest",
    },
    size: {
      baseName: "size",
      type: "MetricRequest",
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return MetricHostmapRequests.attributeTypeMap;
  }

  public constructor() {}
}
