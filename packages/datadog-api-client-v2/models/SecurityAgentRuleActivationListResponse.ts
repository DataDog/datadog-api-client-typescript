/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { SecurityAgentRuleActivationData } from "./SecurityAgentRuleActivationData";
import { SecurityAgentRuleActivationListMeta } from "./SecurityAgentRuleActivationListMeta";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Response containing a paginated list of detection rule activations.
 */
export class SecurityAgentRuleActivationListResponse {
  /**
   * List of detection rule activation objects.
   */
  "data": Array<SecurityAgentRuleActivationData>;
  /**
   * Metadata for rule activation list responses.
   */
  "meta": SecurityAgentRuleActivationListMeta;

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
      type: "Array<SecurityAgentRuleActivationData>",
      required: true,
    },
    meta: {
      baseName: "meta",
      type: "SecurityAgentRuleActivationListMeta",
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
    return SecurityAgentRuleActivationListResponse.attributeTypeMap;
  }

  public constructor() {}
}
