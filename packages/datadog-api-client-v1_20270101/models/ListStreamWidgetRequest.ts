/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { ListStreamColumn } from "./ListStreamColumn";
import { ListStreamQuery } from "./ListStreamQuery";
import { ListStreamResponseFormat } from "./ListStreamResponseFormat";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Event-list request for a list stream widget.
 */
export class ListStreamWidgetRequest {
  /**
   * Columns to display.
   */
  "columns": Array<ListStreamColumn>;
  /**
   * Query union for event-list stream widget requests.
   */
  "query": ListStreamQuery;
  /**
   * Event list response format discriminator.
   */
  "responseFormat": ListStreamResponseFormat;

  /**
   * @ignore
   */
  "_unparsed"?: boolean;

  /**
   * @ignore
   */
  static readonly attributeTypeMap: AttributeTypeMap = {
    columns: {
      baseName: "columns",
      type: "Array<ListStreamColumn>",
      required: true,
    },
    query: {
      baseName: "query",
      type: "ListStreamQuery",
      required: true,
    },
    responseFormat: {
      baseName: "response_format",
      type: "ListStreamResponseFormat",
      required: true,
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return ListStreamWidgetRequest.attributeTypeMap;
  }

  public constructor() {}
}
