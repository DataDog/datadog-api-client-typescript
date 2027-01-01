/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { CalendarIntervalMonthType } from "./CalendarIntervalMonthType";
import { DayOfTheMonth } from "./DayOfTheMonth";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Calendar Interval Month.
 */
export class CalendarIntervalMonth {
  /**
   * Day of the month (1-31).
   */
  "alignment"?: DayOfTheMonth;
  /**
   * Quantity.
   */
  "quantity"?: number;
  /**
   * IANA time zone identifier, for example America/New_York.
   */
  "timezone"?: string;
  /**
   * Type discriminator.
   */
  "type": CalendarIntervalMonthType;

  /**
   * @ignore
   */
  "_unparsed"?: boolean;

  /**
   * @ignore
   */
  static readonly attributeTypeMap: AttributeTypeMap = {
    alignment: {
      baseName: "alignment",
      type: "DayOfTheMonth",
    },
    quantity: {
      baseName: "quantity",
      type: "number",
      format: "double",
    },
    timezone: {
      baseName: "timezone",
      type: "string",
    },
    type: {
      baseName: "type",
      type: "CalendarIntervalMonthType",
      required: true,
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return CalendarIntervalMonth.attributeTypeMap;
  }

  public constructor() {}
}
