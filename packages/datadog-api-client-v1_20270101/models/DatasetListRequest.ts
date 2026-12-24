/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { DatasetListRequestQuery } from "./DatasetListRequestQuery";
import { DatasetListRequestRequestType } from "./DatasetListRequestRequestType";
import { ListStreamColumn } from "./ListStreamColumn";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Dataset List Request.
 */
export class DatasetListRequest {
  /**
   * Columns to display.
   */
  "columns": Array<ListStreamColumn>;
  /**
   * Dataset List Request Query.
   */
  "query": DatasetListRequestQuery;
  /**
   * Request type discriminator.
   */
  "requestType": DatasetListRequestRequestType;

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
      type: "DatasetListRequestQuery",
      required: true,
    },
    requestType: {
      baseName: "request_type",
      type: "DatasetListRequestRequestType",
      required: true,
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return DatasetListRequest.attributeTypeMap;
  }

  public constructor() {}
}
