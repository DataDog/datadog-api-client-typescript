/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { EventPipelineGrokParserRules } from "./EventPipelineGrokParserRules";
import { EventPipelineGrokParserType } from "./EventPipelineGrokParserType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Create custom grok rules to parse the full message or a specific attribute of your raw event.
 */
export class EventPipelineGrokParser {
  /**
   * Set of rules for the grok parser.
   */
  "grok": EventPipelineGrokParserRules;
  /**
   * Whether or not the processor is enabled.
   */
  "isEnabled"?: boolean;
  /**
   * Name of the processor.
   */
  "name"?: string;
  /**
   * List of sample events to test this grok parser.
   */
  "samples"?: Array<string>;
  /**
   * Name of the event attribute to parse.
   */
  "source": string;
  /**
   * Type of grok parser.
   */
  "type": EventPipelineGrokParserType;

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
    grok: {
      baseName: "grok",
      type: "EventPipelineGrokParserRules",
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
    samples: {
      baseName: "samples",
      type: "Array<string>",
    },
    source: {
      baseName: "source",
      type: "string",
      required: true,
    },
    type: {
      baseName: "type",
      type: "EventPipelineGrokParserType",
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
    return EventPipelineGrokParser.attributeTypeMap;
  }

  public constructor() {}
}
