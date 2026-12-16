/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { TeamReference } from "./TeamReference";
import { UserConfigurationPolicyData } from "./UserConfigurationPolicyData";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Response containing the configuration policies that apply to a user.
 */
export class UserConfigurationPoliciesResponse {
  /**
   * The configuration policies that apply to the user.
   */
  "data": Array<UserConfigurationPolicyData>;
  /**
   * Related resources requested with the `include` query parameter.
   */
  "included"?: Array<TeamReference>;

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
    data: {
      baseName: "data",
      type: "Array<UserConfigurationPolicyData>",
      required: true,
    },
    included: {
      baseName: "included",
      type: "Array<TeamReference>",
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
    return UserConfigurationPoliciesResponse.attributeTypeMap;
  }

  public constructor() {}
}
