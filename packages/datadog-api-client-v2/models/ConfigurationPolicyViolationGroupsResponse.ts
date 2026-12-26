/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { ConfigurationPolicyViolationGroupData } from "./ConfigurationPolicyViolationGroupData";
import { ConfigurationPolicyViolationGroupsResponseMeta } from "./ConfigurationPolicyViolationGroupsResponseMeta";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Response containing groups of violations of a configuration policy.
 */
export class ConfigurationPolicyViolationGroupsResponse {
  /**
   * The violation groups.
   */
  "data": Array<ConfigurationPolicyViolationGroupData>;
  /**
   * Response metadata.
   */
  "meta"?: ConfigurationPolicyViolationGroupsResponseMeta;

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
      type: "Array<ConfigurationPolicyViolationGroupData>",
      required: true,
    },
    meta: {
      baseName: "meta",
      type: "ConfigurationPolicyViolationGroupsResponseMeta",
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
    return ConfigurationPolicyViolationGroupsResponse.attributeTypeMap;
  }

  public constructor() {}
}
