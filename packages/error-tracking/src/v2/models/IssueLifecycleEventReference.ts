import { AttributeTypeMap } from "@datadog/datadog-api-client-core";

import { IssueLifecycleEventType } from "./IssueLifecycleEventType";

/**
 * An event in the issue's life cycle.
 */
export class IssueLifecycleEventReference {
  /**
   * Event identifier.
   */
  "id": string;
  /**
   * Type of the life cycle event.
   */
  "type": IssueLifecycleEventType;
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
      type: "IssueLifecycleEventType",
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
    return IssueLifecycleEventReference.attributeTypeMap;
  }

  public constructor() {}
}
