import { AttributeTypeMap } from "@datadog/datadog-api-client-core";

import { AgentTargetType } from "./AgentTargetType";

/**
 * Relationship reference to an agent escalation target. This feature is in preview and is subject to change. Contact [Datadog Support](https://docs.datadoghq.com/help/) for access.
 */
export class AgentTarget {
  /**
   * Specifies the unique identifier of the agent target. This feature is in preview and is subject to change. Contact [Datadog Support](https://docs.datadoghq.com/help/) for access.
   */
  "id": string;
  /**
   * Indicates that the resource is an `agent` target. This feature is in preview and is subject to change. Contact [Datadog Support](https://docs.datadoghq.com/help/) for access.
   */
  "type": AgentTargetType;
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
    id: {
      baseName: "id",
      type: "string",
      required: true,
    },
    type: {
      baseName: "type",
      type: "AgentTargetType",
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
    return AgentTarget.attributeTypeMap;
  }

  public constructor() {}
}
