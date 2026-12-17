/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { RUMRetentionFilterSuggestionCategory } from "./RUMRetentionFilterSuggestionCategory";
import { RUMRetentionFilterSuggestionEventType } from "./RUMRetentionFilterSuggestionEventType";
import { RUMRetentionFilterSuggestionSource } from "./RUMRetentionFilterSuggestionSource";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * The filter configuration and coverage information for a suggestion.
 */
export class RUMRetentionFilterSuggestionAttributes {
  /**
   * The category that the suggestion appears under.
   */
  "category": RUMRetentionFilterSuggestionCategory;
  /**
   * The RUM event type that the suggested filter applies to.
   */
  "eventType": RUMRetentionFilterSuggestionEventType;
  /**
   * IDs of existing retention filters that cover this suggestion. Omitted when no filter matches
   * or coverage could not be evaluated.
   */
  "matchingRetentionFilterIds"?: Array<string>;
  /**
   * The suggested filter name.
   */
  "name": string;
  /**
   * The suggested filter query.
   */
  "query": string;
  /**
   * The ID of the existing retention filter targeted by an edit suggestion. Omitted when there is no filter to edit.
   */
  "retentionFilterToEditId"?: string;
  /**
   * The percentage of matching sessions the suggested filter should retain.
   */
  "sampleRate": number;
  /**
   * How the suggestion was generated. A `static` suggestion comes from a predefined set.
   * A `dynamic` suggestion is based on the application's RUM data.
   * An `edit` suggestion recommends changing the retention rate of an existing filter when one is available.
   */
  "source": RUMRetentionFilterSuggestionSource;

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
    category: {
      baseName: "category",
      type: "RUMRetentionFilterSuggestionCategory",
      required: true,
    },
    eventType: {
      baseName: "event_type",
      type: "RUMRetentionFilterSuggestionEventType",
      required: true,
    },
    matchingRetentionFilterIds: {
      baseName: "matching_retention_filter_ids",
      type: "Array<string>",
    },
    name: {
      baseName: "name",
      type: "string",
      required: true,
    },
    query: {
      baseName: "query",
      type: "string",
      required: true,
    },
    retentionFilterToEditId: {
      baseName: "retention_filter_to_edit_id",
      type: "string",
    },
    sampleRate: {
      baseName: "sample_rate",
      type: "number",
      required: true,
      format: "double",
    },
    source: {
      baseName: "source",
      type: "RUMRetentionFilterSuggestionSource",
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
    return RUMRetentionFilterSuggestionAttributes.attributeTypeMap;
  }

  public constructor() {}
}
