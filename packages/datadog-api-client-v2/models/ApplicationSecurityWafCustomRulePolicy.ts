/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * The settings of the WAF custom rule in a WAF policy.
 */
export class ApplicationSecurityWafCustomRulePolicy {
  /**
   * Indicates whether the WAF custom rule blocks requests in this policy.
   */
  "blocking"?: boolean;
  /**
   * Indicates whether the WAF custom rule is enabled in this policy.
   */
  "enabled"?: boolean;
  /**
   * The identifier of an existing WAF policy. Creating a WAF custom rule with an unknown identifier returns a `404` error. Updating an existing WAF custom rule does not check the identifier.
   */
  "policyId": string;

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
    blocking: {
      baseName: "blocking",
      type: "boolean",
    },
    enabled: {
      baseName: "enabled",
      type: "boolean",
    },
    policyId: {
      baseName: "policy_id",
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
    return ApplicationSecurityWafCustomRulePolicy.attributeTypeMap;
  }

  public constructor() {}
}
