/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { SecurityAgentDetectionRuleData } from "./SecurityAgentDetectionRuleData";
import { SecurityAgentDetectionRuleListMeta } from "./SecurityAgentDetectionRuleListMeta";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Response containing one page of detection rules.
 */
export class SecurityAgentDetectionRuleListResponse {
  /**
   * The rules on this page, sorted by ID.
   */
  "data": Array<SecurityAgentDetectionRuleData>;
  /**
   * Metadata of a detection rule list.
   */
  "meta": SecurityAgentDetectionRuleListMeta;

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
      type: "Array<SecurityAgentDetectionRuleData>",
      required: true,
    },
    meta: {
      baseName: "meta",
      type: "SecurityAgentDetectionRuleListMeta",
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
    return SecurityAgentDetectionRuleListResponse.attributeTypeMap;
  }

  public constructor() {}
}
