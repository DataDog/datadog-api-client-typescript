/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { SecurityAgentGroupingSettingsVersion } from "./SecurityAgentGroupingSettingsVersion";
import { SecurityAgentGroupingStrategy } from "./SecurityAgentGroupingStrategy";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Signal grouping configuration for Bits Security Analyst investigations.
 */
export class SecurityAgentGroupingSettings {
  /**
   * Ordered list of selected Cloud SIEM signal grouping strategies (at most 1).
   */
  "strategies": Array<SecurityAgentGroupingStrategy>;
  /**
   * Schema version for grouping settings.
   */
  "version": SecurityAgentGroupingSettingsVersion;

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
    strategies: {
      baseName: "strategies",
      type: "Array<SecurityAgentGroupingStrategy>",
      required: true,
    },
    version: {
      baseName: "version",
      type: "SecurityAgentGroupingSettingsVersion",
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
    return SecurityAgentGroupingSettings.attributeTypeMap;
  }

  public constructor() {}
}
