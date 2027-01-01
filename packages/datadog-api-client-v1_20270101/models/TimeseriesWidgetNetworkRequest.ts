/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { LogQueryDefinition } from "./LogQueryDefinition";
import { TimeseriesRequestStyle } from "./TimeseriesRequestStyle";
import { TimeseriesWidgetExpressionAlias } from "./TimeseriesWidgetExpressionAlias";
import { WidgetDisplayType } from "./WidgetDisplayType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Timeseries request using a legacy Network query.
 */
export class TimeseriesWidgetNetworkRequest {
  /**
   * Widget Display Type.
   */
  "displayType"?: WidgetDisplayType;
  /**
   * Backend Request Metadata.
   */
  "metadata"?: Array<TimeseriesWidgetExpressionAlias>;
  /**
   * Log Query Definition.
   */
  "networkQuery": LogQueryDefinition;
  /**
   * On right yaxis.
   */
  "onRightYaxis"?: boolean;
  /**
   * Timeseries Request Style.
   */
  "style"?: TimeseriesRequestStyle;

  /**
   * @ignore
   */
  "_unparsed"?: boolean;

  /**
   * @ignore
   */
  static readonly attributeTypeMap: AttributeTypeMap = {
    displayType: {
      baseName: "display_type",
      type: "WidgetDisplayType",
    },
    metadata: {
      baseName: "metadata",
      type: "Array<TimeseriesWidgetExpressionAlias>",
    },
    networkQuery: {
      baseName: "network_query",
      type: "LogQueryDefinition",
      required: true,
    },
    onRightYaxis: {
      baseName: "on_right_yaxis",
      type: "boolean",
    },
    style: {
      baseName: "style",
      type: "TimeseriesRequestStyle",
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return TimeseriesWidgetNetworkRequest.attributeTypeMap;
  }

  public constructor() {}
}
