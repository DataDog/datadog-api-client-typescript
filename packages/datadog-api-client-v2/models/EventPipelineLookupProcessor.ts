/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { EventPipelineLookupProcessorType } from "./EventPipelineLookupProcessorType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Use the lookup processor to define a mapping between an event attribute
 * and a human readable value saved in the processor's mapping table.
 * For example, you can use the lookup processor to map an internal service ID
 * into a human readable service name.
 */
export class EventPipelineLookupProcessor {
  /**
   * Value to set the target attribute if the source value is not found in the list.
   */
  "defaultLookup"?: string;
  /**
   * Whether or not the processor is enabled.
   */
  "isEnabled"?: boolean;
  /**
   * Mapping table of values for the source attribute and their associated target attribute values,
   * formatted as `["source_key1,target_value1", "source_key2,target_value2"]`.
   */
  "lookupTable": Array<string>;
  /**
   * Name of the processor.
   */
  "name"?: string;
  /**
   * Source attribute used to perform the lookup.
   */
  "source": string;
  /**
   * Name of the attribute that contains the corresponding value in the mapping list
   * or the `default_lookup` if not found in the mapping list.
   */
  "target": string;
  /**
   * Type of lookup processor.
   */
  "type": EventPipelineLookupProcessorType;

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
    defaultLookup: {
      baseName: "default_lookup",
      type: "string",
    },
    isEnabled: {
      baseName: "is_enabled",
      type: "boolean",
    },
    lookupTable: {
      baseName: "lookup_table",
      type: "Array<string>",
      required: true,
    },
    name: {
      baseName: "name",
      type: "string",
    },
    source: {
      baseName: "source",
      type: "string",
      required: true,
    },
    target: {
      baseName: "target",
      type: "string",
      required: true,
    },
    type: {
      baseName: "type",
      type: "EventPipelineLookupProcessorType",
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
    return EventPipelineLookupProcessor.attributeTypeMap;
  }

  public constructor() {}
}
