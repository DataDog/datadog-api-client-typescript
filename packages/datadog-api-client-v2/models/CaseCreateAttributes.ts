/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { CaseInsight } from "./CaseInsight";
import { CasePriority } from "./CasePriority";
import { CustomAttributeValue } from "./CustomAttributeValue";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Work item creation attributes
 */
export class CaseCreateAttributes {
  /**
   * Key-value pairs of work item attributes. Each key maps to an array of string values, used for flexible metadata such as labels or tags.
   */
  "attributes"?: { [key: string]: Array<string> };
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
   * Work item type UUID. Use the project's `default_work_type_id` (from the project endpoints) when there is no preference.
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
    attributes: {
      baseName: "attributes",
      type: "{ [key: string]: Array<string>; }",
    },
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
