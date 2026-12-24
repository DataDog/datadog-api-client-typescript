/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { TopologyMapNetworkPathQueryTestIdsItemIdType } from "./TopologyMapNetworkPathQueryTestIdsItemIdType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Topology Map Network Path Query Test Ids Item.
 */
export class TopologyMapNetworkPathQueryTestIdsItem {
  /**
   * Topology Map Network Path Query Test Ids Item Id Type.
   */
  "idType": TopologyMapNetworkPathQueryTestIdsItemIdType;
  /**
   * Value.
   */
  "value": string;

  /**
   * @ignore
   */
  "_unparsed"?: boolean;

  /**
   * @ignore
   */
  static readonly attributeTypeMap: AttributeTypeMap = {
    idType: {
      baseName: "id_type",
      type: "TopologyMapNetworkPathQueryTestIdsItemIdType",
      required: true,
    },
    value: {
      baseName: "value",
      type: "string",
      required: true,
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return TopologyMapNetworkPathQueryTestIdsItem.attributeTypeMap;
  }

  public constructor() {}
}
