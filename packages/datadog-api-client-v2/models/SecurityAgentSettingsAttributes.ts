/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { SecurityAgentMinimumSeverity } from "./SecurityAgentMinimumSeverity";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * The Bits Security Analyst settings of the organization.
 */
export class SecurityAgentSettingsAttributes {
  /**
   * The lowest signal severity that Bits Security Analyst investigates automatically. It is `medium` until the
   * organization changes it, and goes back to `medium` when Bits Security Analyst is turned off. It does not turn
   * on any detection rule: a lower severity adds investigations only for rules that Bits Security Analyst is
   * already turned on for. The query filter and the supported sources still apply. It does not apply to
   * investigations started by a person or through the API.
   */
  "minimumSeverity": SecurityAgentMinimumSeverity;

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
    minimumSeverity: {
      baseName: "minimum_severity",
      type: "SecurityAgentMinimumSeverity",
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
    return SecurityAgentSettingsAttributes.attributeTypeMap;
  }

  public constructor() {}
}
