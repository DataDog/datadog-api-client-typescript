/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { TimeseriesXAxisDayDateFormat } from "./TimeseriesXAxisDayDateFormat";
import { TimeseriesXAxisMonthDateFormat } from "./TimeseriesXAxisMonthDateFormat";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Timeseries XAxis Date Format.
 */
export class TimeseriesXAxisDateFormat {
  /**
   * Preset `date-fns` format strings for rendering day-resolution x-axis ticks
   * (e.g. `Jun 6`). `auto` keeps the existing automatic day-format behavior.
   */
  "day"?: TimeseriesXAxisDayDateFormat;
  /**
   * Preset `date-fns` format strings for rendering month-resolution x-axis
   * ticks. `auto` keeps the existing automatic month-format behavior.
   */
  "month"?: TimeseriesXAxisMonthDateFormat;

  /**
   * @ignore
   */
  "_unparsed"?: boolean;

  /**
   * @ignore
   */
  static readonly attributeTypeMap: AttributeTypeMap = {
    day: {
      baseName: "day",
      type: "TimeseriesXAxisDayDateFormat",
    },
    month: {
      baseName: "month",
      type: "TimeseriesXAxisMonthDateFormat",
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return TimeseriesXAxisDateFormat.attributeTypeMap;
  }

  public constructor() {}
}
