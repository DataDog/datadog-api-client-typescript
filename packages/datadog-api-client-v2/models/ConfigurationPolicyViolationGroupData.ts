/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { ConfigurationPolicyViolationGroupAttributes } from "./ConfigurationPolicyViolationGroupAttributes";
import { ConfigurationPolicyViolationGroupType } from "./ConfigurationPolicyViolationGroupType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * A group of violations of a configuration policy.
 */
export class ConfigurationPolicyViolationGroupData {
  /**
   * A group of violations of a configuration policy.
   */
  "attributes": ConfigurationPolicyViolationGroupAttributes;
  /**
   * The group key.
   */
  "id": string;
  /**
   * Indicates that the resource is of type `configuration_policy_violation_groups`.
   */
  "type": ConfigurationPolicyViolationGroupType;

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
    attributes: {
      baseName: "attributes",
      type: "ConfigurationPolicyViolationGroupAttributes",
      required: true,
    },
    id: {
      baseName: "id",
      type: "string",
      required: true,
    },
    type: {
      baseName: "type",
      type: "ConfigurationPolicyViolationGroupType",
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
    return ConfigurationPolicyViolationGroupData.attributeTypeMap;
  }

  public constructor() {}
}
