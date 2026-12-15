/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { EventPipelineVrlProcessorType } from "./EventPipelineVrlProcessorType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Use the VRL processor to transform events with a [Vector Remap Language (VRL)](https://vector.dev/docs/reference/vrl/) program.
 * The script runs against each event that matches the pipeline filter and can read, add,
 * modify, or remove event attributes.
 *
 * **Notes**:
 *
 * - The VRL processor is available only to organizations that have it enabled.
 *   Other organizations receive a `400` response when they send a pipeline that contains it.
 * - The script is compiled when the pipeline is saved. The API returns a `400` response if the script
 *   does not compile, or if it writes to or deletes reserved event fields.
 */
export class EventPipelineVrlProcessor {
  /**
   * Whether or not the processor is enabled.
   */
  "isEnabled"?: boolean;
  /**
   * Name of the processor.
   */
  "name"?: string;
  /**
   * The Vector Remap Language (VRL) program to run against each matching event.
   * The script must contain at least one non-blank character and can be at most 9,997 bytes when UTF-8 encoded.
   */
  "script": string;
  /**
   * Type of VRL processor.
   */
  "type": EventPipelineVrlProcessorType;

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
    script: {
      baseName: "script",
      type: "string",
      required: true,
    },
    type: {
      baseName: "type",
      type: "EventPipelineVrlProcessorType",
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
    return EventPipelineVrlProcessor.attributeTypeMap;
  }

  public constructor() {}
}
