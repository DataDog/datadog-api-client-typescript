/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { TeamRemappingsOffsetPageType } from "./TeamRemappingsOffsetPageType";

import { AttributeTypeMap, Int64 } from "../../datadog-api-client-common/util";

/**
 * Offset-limit pagination metadata for team remappings.
 */
export class TeamRemappingsResponseMetaPage {
  /**
   * First offset.
   */
  "firstOffset": Int64;
  /**
   * Last offset. Null when unavailable.
   */
  "lastOffset": Int64 | null;
  /**
   * Maximum number of remappings returned per page.
   */
  "limit": Int64;
  /**
   * Next offset. Null when on the last page.
   */
  "nextOffset": Int64 | null;
  /**
   * Current zero-based offset.
   */
  "offset": Int64;
  /**
   * Previous offset. Null when on the first page.
   */
  "prevOffset": Int64 | null;
  /**
   * Total number of team remappings matching the filters.
   */
  "total": Int64;
  /**
   * Offset-limit pagination mode.
   */
  "type": TeamRemappingsOffsetPageType;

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
    firstOffset: {
      baseName: "first_offset",
      type: "number",
      required: true,
      format: "int64",
    },
    lastOffset: {
      baseName: "last_offset",
      type: "number",
      required: true,
      format: "int64",
    },
    limit: {
      baseName: "limit",
      type: "number",
      required: true,
      format: "int64",
    },
    nextOffset: {
      baseName: "next_offset",
      type: "number",
      required: true,
      format: "int64",
    },
    offset: {
      baseName: "offset",
      type: "number",
      required: true,
      format: "int64",
    },
    prevOffset: {
      baseName: "prev_offset",
      type: "number",
      required: true,
      format: "int64",
    },
    total: {
      baseName: "total",
      type: "number",
      required: true,
      format: "int64",
    },
    type: {
      baseName: "type",
      type: "TeamRemappingsOffsetPageType",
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
    return TeamRemappingsResponseMetaPage.attributeTypeMap;
  }

  public constructor() {}
}
