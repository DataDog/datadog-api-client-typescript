/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { ExperimentsMetricSQLModelPropertyValueV2DTODataAttributes } from "./ExperimentsMetricSQLModelPropertyValueV2DTODataAttributes";
import { ExperimentsMetricSQLModelPropertyValueV2DTODataType } from "./ExperimentsMetricSQLModelPropertyValueV2DTODataType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * JSON:API resource for one known value of a metric SQL model property.
 */
export class ExperimentsMetricSQLModelPropertyValueV2DTOData {
  /**
   * Fields of a metric SQL model property value.
   */
  "attributes": ExperimentsMetricSQLModelPropertyValueV2DTODataAttributes;
  /**
   * ID of the property value.
   */
  "id": string;
  /**
   * Metric SQL model property values resource type.
   */
  "type": ExperimentsMetricSQLModelPropertyValueV2DTODataType;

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
      type: "ExperimentsMetricSQLModelPropertyValueV2DTODataAttributes",
      required: true,
    },
    id: {
      baseName: "id",
      type: "string",
      required: true,
      format: "uuid",
    },
    type: {
      baseName: "type",
      type: "ExperimentsMetricSQLModelPropertyValueV2DTODataType",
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
    return ExperimentsMetricSQLModelPropertyValueV2DTOData.attributeTypeMap;
  }

  public constructor() {}
}
