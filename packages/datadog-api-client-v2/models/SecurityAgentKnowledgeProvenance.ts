/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Read-only provenance information for a learned situational knowledge entry, or `null` for manually authored entries.
 */
export class SecurityAgentKnowledgeProvenance {
  /**
   * Human-readable key or label of the originating case, if applicable.
   */
  "caseKey"?: string;
  /**
   * Relative Datadog URL path to the originating case, if applicable.
   */
  "casePath"?: string;
  /**
   * Identifier of the learning run or source item, if available.
   */
  "sourceId"?: string;
  /**
   * Origin of the learned entry. Always `analyst_learning`.
   */
  "sourceType": string;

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
    caseKey: {
      baseName: "case_key",
      type: "string",
    },
    casePath: {
      baseName: "case_path",
      type: "string",
    },
    sourceId: {
      baseName: "source_id",
      type: "string",
    },
    sourceType: {
      baseName: "source_type",
      type: "string",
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
    return SecurityAgentKnowledgeProvenance.attributeTypeMap;
  }

  public constructor() {}
}
