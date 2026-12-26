/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { ConfigurationPolicyPolicyType } from "./ConfigurationPolicyPolicyType";
import { ConfigurationPolicyScope } from "./ConfigurationPolicyScope";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * A configuration policy that applies to a user, with whether the user complies with it.
 */
export class UserConfigurationPolicyAttributes {
  /**
   * Whether the user's current notification rules satisfy the configuration policy.
   */
  "compliant": boolean;
  /**
   * Whether the configuration policy is evaluated.
   */
  "enabled": boolean;
  /**
   * Whether the configuration policy blocks notification rule changes that would break it.
   */
  "enforced": boolean;
  /**
   * The kind of requirement the configuration policy enforces. `notification_profile` checks responders' notification rules.
   */
  "policyType": ConfigurationPolicyPolicyType;
  /**
   * The notification requirement. A responder satisfies it with at least one notification rule for `urgency` that uses `channel` and notifies within `max_delay_minutes`.
   */
  "scope": ConfigurationPolicyScope;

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
    compliant: {
      baseName: "compliant",
      type: "boolean",
      required: true,
    },
    enabled: {
      baseName: "enabled",
      type: "boolean",
      required: true,
    },
    enforced: {
      baseName: "enforced",
      type: "boolean",
      required: true,
    },
    policyType: {
      baseName: "policy_type",
      type: "ConfigurationPolicyPolicyType",
      required: true,
    },
    scope: {
      baseName: "scope",
      type: "ConfigurationPolicyScope",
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
    return UserConfigurationPolicyAttributes.attributeTypeMap;
  }

  public constructor() {}
}
