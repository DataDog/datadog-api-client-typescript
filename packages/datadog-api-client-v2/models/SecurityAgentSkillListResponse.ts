/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { SecurityAgentSkillData } from "./SecurityAgentSkillData";
import { SecurityAgentSkillListMeta } from "./SecurityAgentSkillListMeta";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Response containing one page of skills.
 */
export class SecurityAgentSkillListResponse {
  /**
   * The skills on this page, newest first. Deleted skills are not listed.
   */
  "data": Array<SecurityAgentSkillData>;
  /**
   * Metadata of a skill list.
   */
  "meta": SecurityAgentSkillListMeta;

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
      type: "Array<SecurityAgentSkillData>",
      required: true,
    },
    meta: {
      baseName: "meta",
      type: "SecurityAgentSkillListMeta",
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
    return SecurityAgentSkillListResponse.attributeTypeMap;
  }

  public constructor() {}
}
