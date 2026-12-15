/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { EventPipelineCategoryProcessorCategory } from "./EventPipelineCategoryProcessorCategory";
import { EventPipelineCategoryProcessorType } from "./EventPipelineCategoryProcessorType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Use the category processor to add a new attribute (without spaces or special characters
 * in the new attribute name) to an event matching a provided search query.
 * Use categories to create groups for an analytical view.
 *
 * **Notes**:
 *
 * - The query can be done on any event attribute or tag, whether it is a facet or not.
 *   Wildcards can also be used inside your query.
 * - Once the event has matched one of the processor queries, it stops.
 *   Make sure they are properly ordered in case an event could match several queries.
 * - The names of the categories must be unique.
 */
export class EventPipelineCategoryProcessor {
  /**
   * Array of categories, each with a filter and the `name` value to assign to events that match it.
   */
  "categories": Array<EventPipelineCategoryProcessorCategory>;
  /**
   * Whether or not the processor is enabled.
   */
  "isEnabled"?: boolean;
  /**
   * Name of the processor.
   */
  "name"?: string;
  /**
   * Name of the target attribute whose value is defined by the matching category.
   */
  "target": string;
  /**
   * Type of category processor.
   */
  "type": EventPipelineCategoryProcessorType;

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
    categories: {
      baseName: "categories",
      type: "Array<EventPipelineCategoryProcessorCategory>",
      required: true,
    },
    isEnabled: {
      baseName: "is_enabled",
      type: "boolean",
    },
    name: {
      baseName: "name",
      type: "string",
    },
    target: {
      baseName: "target",
      type: "string",
      required: true,
    },
    type: {
      baseName: "type",
      type: "EventPipelineCategoryProcessorType",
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
    return EventPipelineCategoryProcessor.attributeTypeMap;
  }

  public constructor() {}
}
