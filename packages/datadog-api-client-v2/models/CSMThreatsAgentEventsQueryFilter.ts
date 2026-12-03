/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Search and filter query settings.
 */
export class CSMThreatsAgentEventsQueryFilter {
  /**
   * Minimum time for the requested events. Supports ISO 8601 dates, date math, and timestamps
   * in milliseconds.
   */
  "from"?: string;
  /**
   * Include internal agent events, such as heartbeats, rule set loads, self-tests, and activity dumps.
   * By default, internal events are excluded, matching the Agent Events explorer.
   */
  "includeInternalEvents"?: boolean;
  /**
   * Search query following the event search syntax. The query is always scoped to
   * Workload Protection agent events.
   */
  "query"?: string;
  /**
   * Maximum time for the requested events. Supports ISO 8601 dates, date math, and timestamps
   * in milliseconds.
   */
  "to"?: string;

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
    from: {
      baseName: "from",
      type: "string",
    },
    includeInternalEvents: {
      baseName: "include_internal_events",
      type: "boolean",
    },
    query: {
      baseName: "query",
      type: "string",
    },
    to: {
      baseName: "to",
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
    return CSMThreatsAgentEventsQueryFilter.attributeTypeMap;
  }

  public constructor() {}
}
