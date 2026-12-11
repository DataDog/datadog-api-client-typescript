import { AttributeTypeMap } from "@datadog/datadog-api-client-core";

import { CaseInsight } from "./CaseInsight";
import { CasePriority } from "./CasePriority";
import { CustomAttributeValue } from "./CustomAttributeValue";

/**
 * Work item creation attributes
 */
export class CaseCreateAttributes {
  /**
   * Work item custom attributes
   */
  "customAttributes"?: { [key: string]: CustomAttributeValue };
  /**
   * Description
   */
  "description"?: string;
  /**
   * Insights attached to the work item when it is created.
   */
  "insights"?: Array<CaseInsight>;
  /**
   * Work item priority
   */
  "priority"?: CasePriority;
  /**
   * Status of the work item. Must be one of the existing statuses for the work item's type.
   */
  "statusName"?: string;
  /**
   * Title
   */
  "title": string;
  /**
   * Work item type UUID
   */
  "typeId": string;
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
    customAttributes: {
      baseName: "custom_attributes",
      type: "{ [key: string]: CustomAttributeValue; }",
    },
    description: {
      baseName: "description",
      type: "string",
    },
    insights: {
      baseName: "insights",
      type: "Array<CaseInsight>",
    },
    priority: {
      baseName: "priority",
      type: "CasePriority",
    },
    statusName: {
      baseName: "status_name",
      type: "string",
    },
    title: {
      baseName: "title",
      type: "string",
      required: true,
    },
    typeId: {
      baseName: "type_id",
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
    return CaseCreateAttributes.attributeTypeMap;
  }

  public constructor() {}
}
