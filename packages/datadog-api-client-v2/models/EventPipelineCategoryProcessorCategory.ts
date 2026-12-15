/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { EventPipelineFilter } from "./EventPipelineFilter";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * A filter and the value assigned to events that match it.
 */
export class EventPipelineCategoryProcessorCategory {
  /**
   * Filter that selects the events a pipeline or category applies to.
   */
  "filter"?: EventPipelineFilter;
  /**
   * Value to assign to the target attribute.
   */
  "name"?: string;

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
    filter: {
      baseName: "filter",
      type: "EventPipelineFilter",
    },
    name: {
      baseName: "name",
      type: "string",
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
    return EventPipelineCategoryProcessorCategory.attributeTypeMap;
  }

  public constructor() {}
}
