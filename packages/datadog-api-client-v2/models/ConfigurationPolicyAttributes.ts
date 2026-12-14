/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { ConfigurationPolicyPolicyType } from "./ConfigurationPolicyPolicyType";
import { ConfigurationPolicyScope } from "./ConfigurationPolicyScope";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Attributes of a configuration policy.
 */
export class ConfigurationPolicyAttributes {
  /**
   * The share of responders the policy applies to who comply with it, from `0` to `1`, as of the last evaluation. Policies that have not been evaluated yet report `1`.
   */
  "complianceScore": number;
  /**
   * Whether the configuration policy is evaluated.
   */
  "enabled": boolean;
  /**
   * Whether the configuration policy blocks notification rule changes that would break it. When `false`, the policy only warns.
   */
  "enforced": boolean;
  /**
   * When responders were last evaluated against the configuration policy.
   */
  "evaluatedAt"?: Date;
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
    complianceScore: {
      baseName: "compliance_score",
      type: "number",
      required: true,
      format: "double",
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
    evaluatedAt: {
      baseName: "evaluated_at",
      type: "Date",
      format: "date-time",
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
    return ConfigurationPolicyAttributes.attributeTypeMap;
  }

  public constructor() {}
}
