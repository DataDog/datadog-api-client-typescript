/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { RUMTimeseriesAttributes } from "./RUMTimeseriesAttributes";
import { RUMTimeseriesType } from "./RUMTimeseriesType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * JSON:API resource for the query result.
 */
export class RUMTimeseriesResource {
  /**
   * Samples for the requested session timeseries.
   */
  "attributes": RUMTimeseriesAttributes;
  /**
   * Deterministic identifier for the request parameters.
   */
  "id": string;
  /**
   * JSON:API resource type for RUM session timeseries.
   */
  "type": RUMTimeseriesType;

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
    attributes: {
      baseName: "attributes",
      type: "RUMTimeseriesAttributes",
      required: true,
    },
    id: {
      baseName: "id",
      type: "string",
      required: true,
    },
    type: {
      baseName: "type",
      type: "RUMTimeseriesType",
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
    return RUMTimeseriesResource.attributeTypeMap;
  }

  public constructor() {}
}
