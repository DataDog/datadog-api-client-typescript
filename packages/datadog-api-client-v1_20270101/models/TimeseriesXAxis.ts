/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { TimeseriesXAxisDateFormat } from "./TimeseriesXAxisDateFormat";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Axis configuration for the x-axis of a time series widget
 * A time series x-axis is a time scale, so none of the numeric-axis options on `Axis` apply
 */
export class TimeseriesXAxis {
  /**
   * Timeseries XAxis Date Format.
   */
  "dateFormat"?: TimeseriesXAxisDateFormat;
  /**
   * Label.
   */
  "label"?: string;

  /**
   * @ignore
   */
  "_unparsed"?: boolean;

  /**
   * @ignore
   */
  static readonly attributeTypeMap: AttributeTypeMap = {
    dateFormat: {
      baseName: "date_format",
      type: "TimeseriesXAxisDateFormat",
    },
    label: {
      baseName: "label",
      type: "string",
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return TimeseriesXAxis.attributeTypeMap;
  }

  public constructor() {}
}
