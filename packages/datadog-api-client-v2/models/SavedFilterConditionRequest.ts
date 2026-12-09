/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { SavedFilterConditionOperator } from "./SavedFilterConditionOperator";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * An inline condition to write in a saved filter. Nested saved-filter references are not supported.
 */
export class SavedFilterConditionRequest {
  /**
   * The attribute evaluated by the condition.
   */
  "attribute": string;
  /**
   * The comparison operator used by a saved filter condition.
   */
  "operator": SavedFilterConditionOperator;
  /**
   * Nested saved-filter references are not supported. Omit this field or send null. All non-null values are rejected.
   */
  "savedFilterId"?: string;
  /**
   * Values used by the condition operator. Values must satisfy the selected operator and the organization targeting limits.
   */
  "value": Array<string>;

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
    attribute: {
      baseName: "attribute",
      type: "string",
      required: true,
    },
    operator: {
      baseName: "operator",
      type: "SavedFilterConditionOperator",
      required: true,
    },
    savedFilterId: {
      baseName: "saved_filter_id",
      type: "string",
    },
    value: {
      baseName: "value",
      type: "Array<string>",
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
    return SavedFilterConditionRequest.attributeTypeMap;
  }

  public constructor() {}
}
