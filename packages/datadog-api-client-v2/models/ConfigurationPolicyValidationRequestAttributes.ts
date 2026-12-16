/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { ConfigurationPolicyPolicyType } from "./ConfigurationPolicyPolicyType";
import { ConfigurationPolicyValidationNotificationRule } from "./ConfigurationPolicyValidationNotificationRule";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * The notification rule change to validate. Set `notification_rule` to validate a create, `notification_rule_id` and `notification_rule` to validate an update, or only `notification_rule_id` to validate a delete. At least one of the two is required.
 */
export class ConfigurationPolicyValidationRequestAttributes {
  /**
   * The notification rule being created or updated, using the fields of the notification rules API.
   */
  "notificationRule"?: ConfigurationPolicyValidationNotificationRule;
  /**
   * The ID of the caller's notification rule being updated or deleted.
   */
  "notificationRuleId"?: string;
  /**
   * The kind of requirement the configuration policy enforces. `notification_profile` checks responders' notification rules.
   */
  "policyType": ConfigurationPolicyPolicyType;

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
    notificationRule: {
      baseName: "notification_rule",
      type: "ConfigurationPolicyValidationNotificationRule",
    },
    notificationRuleId: {
      baseName: "notification_rule_id",
      type: "string",
    },
    policyType: {
      baseName: "policy_type",
      type: "ConfigurationPolicyPolicyType",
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
    return ConfigurationPolicyValidationRequestAttributes.attributeTypeMap;
  }

  public constructor() {}
}
