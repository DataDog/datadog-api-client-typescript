/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Attributes of a session within a playlist, including the session event data and its replay track.
 */
export class PlaylistsSessionDataAttributes {
  /**
   * Raw event data associated with the replay session.
   */
  "sessionEvent"?: { [key: string]: any };
  /**
   * Track the session was recorded on: `replay`, `rum`, or `prodlytics`. Sessions added without `data_source` are on `replay`.
   */
  "track"?: string;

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
    sessionEvent: {
      baseName: "session_event",
      type: "{ [key: string]: any; }",
    },
    track: {
      baseName: "track",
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
    return PlaylistsSessionDataAttributes.attributeTypeMap;
  }

  public constructor() {}
}
