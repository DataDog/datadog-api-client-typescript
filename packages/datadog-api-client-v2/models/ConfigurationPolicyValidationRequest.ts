/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { ConfigurationPolicyValidationRequestData } from "./ConfigurationPolicyValidationRequestData";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Request to validate a change to the caller's notification rules against configuration policies.
 */
export class ConfigurationPolicyValidationRequest {
  /**
   * Data for validating a notification rule change.
   */
  "data": ConfigurationPolicyValidationRequestData;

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
      type: "ConfigurationPolicyValidationRequestData",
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
    return ConfigurationPolicyValidationRequest.attributeTypeMap;
  }

  public constructor() {}
}
