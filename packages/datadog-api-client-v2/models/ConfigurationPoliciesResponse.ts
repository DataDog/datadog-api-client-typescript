/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { ConfigurationPolicyData } from "./ConfigurationPolicyData";
import { TeamReference } from "./TeamReference";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Response containing a list of configuration policies.
 */
export class ConfigurationPoliciesResponse {
  /**
   * The configuration policies.
   */
  "data": Array<ConfigurationPolicyData>;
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
      type: "Array<ConfigurationPolicyData>",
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
    return ConfigurationPoliciesResponse.attributeTypeMap;
  }

  public constructor() {}
}
