/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { EventsDataExtractionExtraction } from "./EventsDataExtractionExtraction";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Data extraction rule for parsing fields from event attributes.
 *
 * Supports two extraction modes:
 * - **Grok extraction** (`type: 'grokExtraction'`): Parsing rules follow Grok syntax, for example `%{date("yyyy-MM-dd"):date} user %{number:user_id} order %{word:status}`.
 * - **Regex extraction** (`type: 'regexExtraction'`): Regular expressions with named capture groups, for example `(?<user_id>\d+) order (?<status>\w+)`.
 */
export class EventsDataExtraction {
  /**
   * Column the expression will be run against. eg "message"
   */
  "column": string;
  /**
   * Events Data Extraction Extraction.
   */
  "extraction": EventsDataExtractionExtraction;

  /**
   * @ignore
   */
  "_unparsed"?: boolean;

  /**
   * @ignore
   */
  static readonly attributeTypeMap: AttributeTypeMap = {
    column: {
      baseName: "column",
      type: "string",
      required: true,
    },
    extraction: {
      baseName: "extraction",
      type: "EventsDataExtractionExtraction",
      required: true,
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return EventsDataExtraction.attributeTypeMap;
  }

  public constructor() {}
}
