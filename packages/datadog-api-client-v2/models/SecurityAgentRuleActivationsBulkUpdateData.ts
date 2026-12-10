/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { SecurityAgentRuleActivationsBulkUpdateAttributes } from "./SecurityAgentRuleActivationsBulkUpdateAttributes";
import { SecurityAgentRuleActivationsBulkUpdateType } from "./SecurityAgentRuleActivationsBulkUpdateType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Request data object for bulk updating detection rule activations.
 */
export class SecurityAgentRuleActivationsBulkUpdateData {
  /**
   * Attributes for bulk updating detection rule activations.
   */
  "attributes": SecurityAgentRuleActivationsBulkUpdateAttributes;
  /**
   * Resource type for bulk updating Bits Security Analyst detection rule activations.
   */
  "type": SecurityAgentRuleActivationsBulkUpdateType;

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
      type: "SecurityAgentRuleActivationsBulkUpdateAttributes",
      required: true,
    },
    type: {
      baseName: "type",
      type: "SecurityAgentRuleActivationsBulkUpdateType",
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
    return SecurityAgentRuleActivationsBulkUpdateData.attributeTypeMap;
  }

  public constructor() {}
}
