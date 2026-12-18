/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { SecurityMonitoringScheduledRuleLastFailure } from "./SecurityMonitoringScheduledRuleLastFailure";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Details about the failing rule.
 */
export class SecurityMonitoringFailedScheduledRuleAttributes {
  /**
   * The most recent execution failure on the current compatible version.
   */
  "lastFailedExecution": SecurityMonitoringScheduledRuleLastFailure;
  /**
   * The rule name.
   */
  "name": string;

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
    lastFailedExecution: {
      baseName: "lastFailedExecution",
      type: "SecurityMonitoringScheduledRuleLastFailure",
      required: true,
    },
    name: {
      baseName: "name",
      type: "string",
      required: true,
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
    return SecurityMonitoringFailedScheduledRuleAttributes.attributeTypeMap;
  }

  public constructor() {}
}
