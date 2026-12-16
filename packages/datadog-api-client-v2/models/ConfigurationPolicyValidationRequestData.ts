/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { ConfigurationPolicyValidationRequestAttributes } from "./ConfigurationPolicyValidationRequestAttributes";
import { ConfigurationPolicyValidationType } from "./ConfigurationPolicyValidationType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Data for validating a notification rule change.
 */
export class ConfigurationPolicyValidationRequestData {
  /**
   * The notification rule change to validate. Set `notification_rule` to validate a create, `notification_rule_id` and `notification_rule` to validate an update, or only `notification_rule_id` to validate a delete. At least one of the two is required.
   */
  "attributes": ConfigurationPolicyValidationRequestAttributes;
  /**
   * Indicates that the resource is of type `configuration_policy_validations`.
   */
  "type": ConfigurationPolicyValidationType;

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
      type: "ConfigurationPolicyValidationRequestAttributes",
      required: true,
    },
    type: {
      baseName: "type",
      type: "ConfigurationPolicyValidationType",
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
    return ConfigurationPolicyValidationRequestData.attributeTypeMap;
  }

  public constructor() {}
}
