/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { ConfigurationPolicyRequestAttributes } from "./ConfigurationPolicyRequestAttributes";
import { ConfigurationPolicyRequestRelationships } from "./ConfigurationPolicyRequestRelationships";
import { ConfigurationPolicyType } from "./ConfigurationPolicyType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Data for replacing a configuration policy.
 */
export class ConfigurationPolicyUpdateRequestData {
  /**
   * Attributes for creating or replacing a configuration policy. Every attribute is required; `false` and `0` are valid values.
   */
  "attributes": ConfigurationPolicyRequestAttributes;
  /**
   * The configuration policy's unique identifier. When set, it must match `policy_id` in the path.
   */
  "id"?: string;
  /**
   * Teams the configuration policy applies to. When omitted or empty, the policy applies to every team with routing rules.
   */
  "relationships"?: ConfigurationPolicyRequestRelationships;
  /**
   * Indicates that the resource is of type `configuration_policies`.
   */
  "type": ConfigurationPolicyType;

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
      type: "ConfigurationPolicyRequestAttributes",
      required: true,
    },
    id: {
      baseName: "id",
      type: "string",
    },
    relationships: {
      baseName: "relationships",
      type: "ConfigurationPolicyRequestRelationships",
    },
    type: {
      baseName: "type",
      type: "ConfigurationPolicyType",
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
    return ConfigurationPolicyUpdateRequestData.attributeTypeMap;
  }

  public constructor() {}
}
