/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { RUMRetentionFilterSuggestionAttributes } from "./RUMRetentionFilterSuggestionAttributes";
import { RUMRetentionFilterSuggestionType } from "./RUMRetentionFilterSuggestionType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * A suggested RUM retention filter.
 */
export class RUMRetentionFilterSuggestion {
  /**
   * The filter configuration and coverage information for a suggestion.
   */
  "attributes": RUMRetentionFilterSuggestionAttributes;
  /**
   * The identifier of the suggestion.
   */
  "id": string;
  /**
   * The resource type for a RUM retention filter suggestion.
   */
  "type": RUMRetentionFilterSuggestionType;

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
      type: "RUMRetentionFilterSuggestionAttributes",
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
      type: "RUMRetentionFilterSuggestionType",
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
    return RUMRetentionFilterSuggestion.attributeTypeMap;
  }

  public constructor() {}
}
