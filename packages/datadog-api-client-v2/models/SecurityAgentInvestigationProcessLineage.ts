/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { SecurityAgentInvestigationLineageProcess } from "./SecurityAgentInvestigationLineageProcess";
import { SecurityAgentInvestigationStepEntity } from "./SecurityAgentInvestigationStepEntity";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * A process tree around the processes that an alert was raised on.
 */
export class SecurityAgentInvestigationProcessLineage {
  /**
   * The processes that the alert was raised on.
   */
  "entities"?: Array<SecurityAgentInvestigationStepEntity>;
  /**
   * The processes in the tree.
   */
  "processes": Array<SecurityAgentInvestigationLineageProcess>;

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
    entities: {
      baseName: "entities",
      type: "Array<SecurityAgentInvestigationStepEntity>",
    },
    processes: {
      baseName: "processes",
      type: "Array<SecurityAgentInvestigationLineageProcess>",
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
    return SecurityAgentInvestigationProcessLineage.attributeTypeMap;
  }

  public constructor() {}
}
