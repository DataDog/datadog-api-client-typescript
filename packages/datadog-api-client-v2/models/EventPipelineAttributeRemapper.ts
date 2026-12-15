/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { EventPipelineAttributeRemapperTargetFormat } from "./EventPipelineAttributeRemapperTargetFormat";
import { EventPipelineAttributeRemapperType } from "./EventPipelineAttributeRemapperType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * The remapper processor remaps any source attribute(s) or tag to another target attribute or tag.
 * The target tag or attribute name cannot contain `:` or `,`.
 */
export class EventPipelineAttributeRemapper {
  /**
   * Whether or not the processor is enabled.
   */
  "isEnabled"?: boolean;
  /**
   * Name of the processor.
   */
  "name"?: string;
  /**
   * Whether to override the target element if it's already set.
   */
  "overrideOnConflict"?: boolean;
  /**
   * Remove or preserve the remapped source element.
   */
  "preserveSource"?: boolean;
  /**
   * Defines if the sources are from event `attribute` or `tag`.
   */
  "sourceType"?: string;
  /**
   * Array of source attributes.
   */
  "sources": Array<string>;
  /**
   * Final attribute or tag name to remap the sources to.
   */
  "target": string;
  /**
   * If the `target_type` of the remapper is `attribute`, try to cast the value to a new specific type.
   * If the cast is not possible, the original type is kept. `string`, `integer`, or `double` are the possible types.
   * If the `target_type` is `tag`, this parameter may not be specified.
   */
  "targetFormat"?: EventPipelineAttributeRemapperTargetFormat;
  /**
   * Defines if the final attribute or tag name is from event `attribute` or `tag`.
   */
  "targetType"?: string;
  /**
   * Type of attribute remapper.
   */
  "type": EventPipelineAttributeRemapperType;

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
    isEnabled: {
      baseName: "is_enabled",
      type: "boolean",
    },
    name: {
      baseName: "name",
      type: "string",
    },
    overrideOnConflict: {
      baseName: "override_on_conflict",
      type: "boolean",
    },
    preserveSource: {
      baseName: "preserve_source",
      type: "boolean",
    },
    sourceType: {
      baseName: "source_type",
      type: "string",
    },
    sources: {
      baseName: "sources",
      type: "Array<string>",
      required: true,
    },
    target: {
      baseName: "target",
      type: "string",
      required: true,
    },
    targetFormat: {
      baseName: "target_format",
      type: "EventPipelineAttributeRemapperTargetFormat",
    },
    targetType: {
      baseName: "target_type",
      type: "string",
    },
    type: {
      baseName: "type",
      type: "EventPipelineAttributeRemapperType",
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
    return EventPipelineAttributeRemapper.attributeTypeMap;
  }

  public constructor() {}
}
