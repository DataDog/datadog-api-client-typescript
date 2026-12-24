/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { LegacyFormulaBackedDataProjectionSource } from "./LegacyFormulaBackedDataProjectionSource";
import { StorageType } from "./StorageType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Non-aggregated query over events platform data, matching data points directly
 */
export class EventsPlatformDataProjectionQueryDefinition {
  /**
   * Sources accepted by the legacy point and scatter data-projection request shape. The shared
   * editor and point-fetch path require Formula-compatible event sources; native Advanced Query
   * projection requests are modeled separately where supported.
   */
  "dataSource": LegacyFormulaBackedDataProjectionSource;
  /**
   * The indexes in which to search for events (logs-specific)
   */
  "indexes"?: Array<string>;
  /**
   * search string - events platform syntax
   */
  "queryString": string;
  /**
   * Storage Type.
   */
  "storage"?: StorageType;

  /**
   * @ignore
   */
  "_unparsed"?: boolean;

  /**
   * @ignore
   */
  static readonly attributeTypeMap: AttributeTypeMap = {
    dataSource: {
      baseName: "data_source",
      type: "LegacyFormulaBackedDataProjectionSource",
      required: true,
    },
    indexes: {
      baseName: "indexes",
      type: "Array<string>",
    },
    queryString: {
      baseName: "query_string",
      type: "string",
      required: true,
    },
    storage: {
      baseName: "storage",
      type: "StorageType",
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return EventsPlatformDataProjectionQueryDefinition.attributeTypeMap;
  }

  public constructor() {}
}
