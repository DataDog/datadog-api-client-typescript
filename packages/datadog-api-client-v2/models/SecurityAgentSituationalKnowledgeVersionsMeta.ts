/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { SecurityAgentSituationalKnowledgeVersionsMetaPage } from "./SecurityAgentSituationalKnowledgeVersionsMetaPage";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Response metadata for listing situational knowledge versions.
 */
export class SecurityAgentSituationalKnowledgeVersionsMeta {
  /**
   * Pagination metadata for situational knowledge versions.
   */
  "page": SecurityAgentSituationalKnowledgeVersionsMetaPage;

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
      type: "SecurityAgentSituationalKnowledgeVersionsMetaPage",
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
    return SecurityAgentSituationalKnowledgeVersionsMeta.attributeTypeMap;
  }

  public constructor() {}
}
