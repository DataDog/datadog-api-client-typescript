/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { ConfigurationPolicyData } from "./ConfigurationPolicyData";
import { ConfigurationPolicyValidationResponseMeta } from "./ConfigurationPolicyValidationResponseMeta";
import { TeamReference } from "./TeamReference";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Result of validating a notification rule change.
 */
export class ConfigurationPolicyValidationResponse {
  /**
   * Enforced configuration policies the change would break. The notification rules API rejects the change with `403` unless the caller has the `on_call_admin` permission.
   */
  "data": Array<ConfigurationPolicyData>;
  /**
   * Related resources requested with the `include` query parameter.
   */
  "included"?: Array<TeamReference>;
  /**
   * Suggested configuration policies the change would break. These warn but don't block.
   */
  "meta": ConfigurationPolicyValidationResponseMeta;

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
    meta: {
      baseName: "meta",
      type: "ConfigurationPolicyValidationResponseMeta",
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
    return ConfigurationPolicyValidationResponse.attributeTypeMap;
  }

  public constructor() {}
}
