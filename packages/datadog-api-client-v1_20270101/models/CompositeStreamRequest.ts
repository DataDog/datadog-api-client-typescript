/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { CompositeStreamRequestColumn } from "./CompositeStreamRequestColumn";
import { CompositeStreamRequestRequestType } from "./CompositeStreamRequestRequestType";
import { ListCompositeQuery } from "./ListCompositeQuery";
import { ListStreamSort } from "./ListStreamSort";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Composite Stream Request.
 */
export class CompositeStreamRequest {
  /**
   * Columns to display.
   */
  "columns": Array<CompositeStreamRequestColumn>;
  /**
   * The set of composite queries that can be used in the list query API
   * These query types do not define aggregations over the data
   */
  "query": ListCompositeQuery;
  /**
   * Request type discriminator.
   */
  "requestType": CompositeStreamRequestRequestType;
  /**
   * List Stream Sort.
   */
  "sort"?: ListStreamSort;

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
      type: "Array<CompositeStreamRequestColumn>",
      required: true,
    },
    query: {
      baseName: "query",
      type: "ListCompositeQuery",
      required: true,
    },
    requestType: {
      baseName: "request_type",
      type: "CompositeStreamRequestRequestType",
      required: true,
    },
    sort: {
      baseName: "sort",
      type: "ListStreamSort",
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return CompositeStreamRequest.attributeTypeMap;
  }

  public constructor() {}
}
