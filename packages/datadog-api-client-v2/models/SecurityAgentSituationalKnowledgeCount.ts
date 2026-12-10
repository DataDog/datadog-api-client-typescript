/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { SecurityAgentSituationalKnowledgeStatus } from "./SecurityAgentSituationalKnowledgeStatus";

import { AttributeTypeMap, Int64 } from "../../datadog-api-client-common/util";

/**
 * The number of entries in one group. Only the grouped-by fields are set.
 */
export class SecurityAgentSituationalKnowledgeCount {
  /**
   * The UUID of the user who saved the entries, when grouping by `author_uuid`.
   */
  "authorUuid"?: string;
  /**
   * The number of entries in the group.
   */
  "count": Int64;
  /**
   * Whether the entries are expired, when grouping by `expired`.
   */
  "expired"?: boolean;
  /**
   * The status of an entry. Bits Security Analyst reads `enabled` entries only. `pending_approval` marks an entry
   * Bits Security Analyst suggested, which waits for review. `deleted` is only returned by the delete endpoint.
   */
  "status"?: SecurityAgentSituationalKnowledgeStatus;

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
    authorUuid: {
      baseName: "author_uuid",
      type: "string",
    },
    count: {
      baseName: "count",
      type: "number",
      required: true,
      format: "int64",
    },
    expired: {
      baseName: "expired",
      type: "boolean",
    },
    status: {
      baseName: "status",
      type: "SecurityAgentSituationalKnowledgeStatus",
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
    return SecurityAgentSituationalKnowledgeCount.attributeTypeMap;
  }

  public constructor() {}
}
