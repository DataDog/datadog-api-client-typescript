/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { SecurityAgentSituationalKnowledgeCountsByStatus } from "./SecurityAgentSituationalKnowledgeCountsByStatus";
import { SecurityAgentSituationalKnowledgeListMetaPage } from "./SecurityAgentSituationalKnowledgeListMetaPage";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Response metadata for listing situational knowledge entries.
 */
export class SecurityAgentSituationalKnowledgeListMeta {
  /**
   * Counts of non-deleted situational knowledge entries grouped by status.
   */
  "countsByStatus": SecurityAgentSituationalKnowledgeCountsByStatus;
  /**
   * Pagination metadata for situational knowledge listing.
   */
  "page": SecurityAgentSituationalKnowledgeListMetaPage;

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
    countsByStatus: {
      baseName: "counts_by_status",
      type: "SecurityAgentSituationalKnowledgeCountsByStatus",
      required: true,
    },
    page: {
      baseName: "page",
      type: "SecurityAgentSituationalKnowledgeListMetaPage",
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
    return SecurityAgentSituationalKnowledgeListMeta.attributeTypeMap;
  }

  public constructor() {}
}
