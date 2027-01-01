/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Used to support view-in-context on the events stream
 */
export class EventsContext {
  /**
   * The event-id to highlight in context in the stream
   */
  "contextEvent"?: string;
  /**
   * An event-id sent to the back-end, cuts off logs results at a given event. This makes it possible to only show N logs before the context_event
   */
  "toEvent"?: string;

  /**
   * @ignore
   */
  "_unparsed"?: boolean;

  /**
   * @ignore
   */
  static readonly attributeTypeMap: AttributeTypeMap = {
    contextEvent: {
      baseName: "context_event",
      type: "string",
    },
    toEvent: {
      baseName: "to_event",
      type: "string",
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return EventsContext.attributeTypeMap;
  }

  public constructor() {}
}
