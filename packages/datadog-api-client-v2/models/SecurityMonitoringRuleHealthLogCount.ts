/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { AttributeTypeMap, Int64 } from "../../datadog-api-client-common/util";

/**
 * The log count of a field for one day.
 */
export class SecurityMonitoringRuleHealthLogCount {
  /**
   * The day the log count covers, in `YYYY-MM-DD` format.
   */
  "coveredDate": string;
  /**
   * The number of logs containing the field on that day.
   */
  "logCount": Int64;

  /**
   * A container for additional, undeclared properties.
   * This is a holder for any undeclared properties as specified with
   * the 'additionalProperties' keyword in the OAS document.
   */
  "additionalProperties"?: { [key: string]: any };

  /**
   * @ignore
   */
  "_unparsed"?: boolean;

  /**
   * @ignore
   */
  static readonly attributeTypeMap: AttributeTypeMap = {
    coveredDate: {
      baseName: "coveredDate",
      type: "string",
      required: true,
    },
    logCount: {
      baseName: "logCount",
      type: "number",
      required: true,
      format: "int64",
    },
    additionalProperties: {
      baseName: "additionalProperties",
      type: "{ [key: string]: any; }",
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return SecurityMonitoringRuleHealthLogCount.attributeTypeMap;
  }

  public constructor() {}
}
