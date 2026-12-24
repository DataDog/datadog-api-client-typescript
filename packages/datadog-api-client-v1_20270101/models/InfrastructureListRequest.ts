/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { InfrastructureListQuery } from "./InfrastructureListQuery";
import { InfrastructureListRequestRequestType } from "./InfrastructureListRequestRequestType";
import { ListStreamColumn } from "./ListStreamColumn";
import { ListStreamSort } from "./ListStreamSort";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Request type for querying infrastructure resources (K8s, ECS, containers, processes)
 */
export class InfrastructureListRequest {
  /**
   * Columns to surface in the table. When empty, the table uses its built-in
   * default columns. When populated, the widget controls the visible columns
   * and persists table-menu changes back into this list.
   */
  "columns": Array<ListStreamColumn>;
  /**
   * Infrastructure List Query.
   */
  "query": InfrastructureListQuery;
  /**
   * Request type discriminator.
   */
  "requestType": InfrastructureListRequestRequestType;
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
      type: "Array<ListStreamColumn>",
      required: true,
    },
    query: {
      baseName: "query",
      type: "InfrastructureListQuery",
      required: true,
    },
    requestType: {
      baseName: "request_type",
      type: "InfrastructureListRequestRequestType",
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
    return InfrastructureListRequest.attributeTypeMap;
  }

  public constructor() {}
}
