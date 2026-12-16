/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { FleetConfigPoliciesV2ResponseMeta } from "./FleetConfigPoliciesV2ResponseMeta";
import { FleetConfigPolicyV2 } from "./FleetConfigPolicyV2";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Response containing the organization's Fleet Automation configuration policies.
 */
export class FleetConfigPoliciesV2Response {
  /**
   * Array of Fleet Automation configuration policies.
   */
  "data": Array<FleetConfigPolicyV2>;
  /**
   * Metadata for the configuration policies list response.
   */
  "meta": FleetConfigPoliciesV2ResponseMeta;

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
      type: "Array<FleetConfigPolicyV2>",
      required: true,
    },
    meta: {
      baseName: "meta",
      type: "FleetConfigPoliciesV2ResponseMeta",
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
    return FleetConfigPoliciesV2Response.attributeTypeMap;
  }

  public constructor() {}
}
