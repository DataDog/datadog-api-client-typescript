/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { ConfigurationPolicyRelationships } from "./ConfigurationPolicyRelationships";
import { UserConfigurationPolicyAttributes } from "./UserConfigurationPolicyAttributes";
import { UserConfigurationPolicyType } from "./UserConfigurationPolicyType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * A configuration policy evaluated for one user.
 */
export class UserConfigurationPolicyData {
  /**
   * A configuration policy that applies to a user, with whether the user complies with it.
   */
  "attributes": UserConfigurationPolicyAttributes;
  /**
   * The configuration policy's unique identifier.
   */
  "id": string;
  /**
   * Relationships of a configuration policy.
   */
  "relationships"?: ConfigurationPolicyRelationships;
  /**
   * Indicates that the resource is of type `user_configuration_policies`.
   */
  "type": UserConfigurationPolicyType;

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
      type: "UserConfigurationPolicyAttributes",
      required: true,
    },
    id: {
      baseName: "id",
      type: "string",
      required: true,
    },
    relationships: {
      baseName: "relationships",
      type: "ConfigurationPolicyRelationships",
    },
    type: {
      baseName: "type",
      type: "UserConfigurationPolicyType",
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
    return UserConfigurationPolicyData.attributeTypeMap;
  }

  public constructor() {}
}
