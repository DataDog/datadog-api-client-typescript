/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { SavedFilterDataType } from "./SavedFilterDataType";
import { SavedFilterSummaryAttributes } from "./SavedFilterSummaryAttributes";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * A saved filter in a list response.
 */
export class SavedFilterSummaryData {
  /**
   * Saved filter details in a list response, including how many feature flags reference the filter. Targeting rules are included only when the request sets `include_rules` to true.
   */
  "attributes": SavedFilterSummaryAttributes;
  /**
   * The ID of the saved filter.
   */
  "id": string;
  /**
   * The saved filter resource type.
   */
  "type": SavedFilterDataType;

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
      type: "SavedFilterSummaryAttributes",
      required: true,
    },
    id: {
      baseName: "id",
      type: "string",
      required: true,
      format: "uuid",
    },
    type: {
      baseName: "type",
      type: "SavedFilterDataType",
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
    return SavedFilterSummaryData.attributeTypeMap;
  }

  public constructor() {}
}
