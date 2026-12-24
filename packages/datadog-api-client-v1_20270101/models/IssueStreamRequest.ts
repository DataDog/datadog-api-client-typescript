/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { IssueStreamColumn } from "./IssueStreamColumn";
import { IssueStreamQuery } from "./IssueStreamQuery";
import { ListStreamResponseFormat } from "./ListStreamResponseFormat";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * List stream widget request for Error Tracking issues.
 */
export class IssueStreamRequest {
  /**
   * Columns to display.
   */
  "columns": Array<IssueStreamColumn>;
  /**
   * List stream query for Error Tracking issues.
   */
  "query": IssueStreamQuery;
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
      type: "Array<IssueStreamColumn>",
      required: true,
    },
    query: {
      baseName: "query",
      type: "IssueStreamQuery",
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
    return IssueStreamRequest.attributeTypeMap;
  }

  public constructor() {}
}
