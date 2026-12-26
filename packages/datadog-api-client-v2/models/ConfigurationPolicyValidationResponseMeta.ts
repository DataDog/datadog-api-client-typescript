/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { ConfigurationPolicyData } from "./ConfigurationPolicyData";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Suggested configuration policies the change would break. These warn but don't block.
 */
export class ConfigurationPolicyValidationResponseMeta {
  /**
   * Configuration policies with `enforced: false` that the change would break.
   */
  "unenforcedPolicies": Array<ConfigurationPolicyData>;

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
    unenforcedPolicies: {
      baseName: "unenforced_policies",
      type: "Array<ConfigurationPolicyData>",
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
    return ConfigurationPolicyValidationResponseMeta.attributeTypeMap;
  }

  public constructor() {}
}
