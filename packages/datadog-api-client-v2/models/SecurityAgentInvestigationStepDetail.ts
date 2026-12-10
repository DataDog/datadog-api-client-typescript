/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { SecurityAgentInvestigationStepEntity } from "./SecurityAgentInvestigationStepEntity";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * The full analysis of a step and the entities it looked at.
 */
export class SecurityAgentInvestigationStepDetail {
  /**
   * The step's full analysis. URLs and email addresses in it are rewritten so they can't be clicked, such
   * as `hxxps://example[.]com`.
   */
  "analysis"?: string;
  /**
   * The entities the step looked at.
   */
  "entities"?: Array<SecurityAgentInvestigationStepEntity>;
  /**
   * Name of the step, as in `steps`.
   */
  "name": string;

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
    analysis: {
      baseName: "analysis",
      type: "string",
    },
    entities: {
      baseName: "entities",
      type: "Array<SecurityAgentInvestigationStepEntity>",
    },
    name: {
      baseName: "name",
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
    return SecurityAgentInvestigationStepDetail.attributeTypeMap;
  }

  public constructor() {}
}
