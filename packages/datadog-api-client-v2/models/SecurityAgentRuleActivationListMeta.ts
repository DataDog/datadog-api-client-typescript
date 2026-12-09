/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { SecurityAgentRuleActivationListPageMeta } from "./SecurityAgentRuleActivationListPageMeta";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Metadata for rule activation list responses.
 */
export class SecurityAgentRuleActivationListMeta {
  /**
   * Pagination metadata for rule activation list responses.
   */
  "page": SecurityAgentRuleActivationListPageMeta;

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
    page: {
      baseName: "page",
      type: "SecurityAgentRuleActivationListPageMeta",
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
    return SecurityAgentRuleActivationListMeta.attributeTypeMap;
  }

  public constructor() {}
}
