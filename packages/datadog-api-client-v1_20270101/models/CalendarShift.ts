/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { CalendarShiftUnit } from "./CalendarShiftUnit";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Calendar Shift.
 */
export class CalendarShift {
  /**
   * Amount.
   */
  "amount": number;
  /**
   * Calendar Shift Unit.
   */
  "unit": CalendarShiftUnit;

  /**
   * @ignore
   */
  "_unparsed"?: boolean;

  /**
   * @ignore
   */
  static readonly attributeTypeMap: AttributeTypeMap = {
    amount: {
      baseName: "amount",
      type: "number",
      required: true,
      format: "double",
    },
    unit: {
      baseName: "unit",
      type: "CalendarShiftUnit",
      required: true,
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return CalendarShift.attributeTypeMap;
  }

  public constructor() {}
}
