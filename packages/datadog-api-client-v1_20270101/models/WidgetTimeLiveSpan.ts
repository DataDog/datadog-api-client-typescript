/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { LegacyLiveSpan } from "./LegacyLiveSpan";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Widget Time Live Span.
 */
export class WidgetTimeLiveSpan {
  /**
   * Hide incomplete cost data.
   */
  "hideIncompleteCostData"?: boolean;
  /**
   * Legacy Live Span.
   */
  "liveSpan": LegacyLiveSpan;

  /**
   * @ignore
   */
  "_unparsed"?: boolean;

  /**
   * @ignore
   */
  static readonly attributeTypeMap: AttributeTypeMap = {
    hideIncompleteCostData: {
      baseName: "hide_incomplete_cost_data",
      type: "boolean",
    },
    liveSpan: {
      baseName: "live_span",
      type: "LegacyLiveSpan",
      required: true,
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return WidgetTimeLiveSpan.attributeTypeMap;
  }

  public constructor() {}
}
