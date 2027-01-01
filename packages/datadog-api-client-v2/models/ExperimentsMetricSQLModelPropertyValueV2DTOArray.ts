/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { ExperimentsMetricSQLModelPropertyValueV2DTOData } from "./ExperimentsMetricSQLModelPropertyValueV2DTOData";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Known values of a metric SQL model property, most common first.
 */
export class ExperimentsMetricSQLModelPropertyValueV2DTOArray {
  /**
   * Property values, most common first. Equal counts are sorted by value.
   */
  "data": Array<ExperimentsMetricSQLModelPropertyValueV2DTOData>;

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
    data: {
      baseName: "data",
      type: "Array<ExperimentsMetricSQLModelPropertyValueV2DTOData>",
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
    return ExperimentsMetricSQLModelPropertyValueV2DTOArray.attributeTypeMap;
  }

  public constructor() {}
}
