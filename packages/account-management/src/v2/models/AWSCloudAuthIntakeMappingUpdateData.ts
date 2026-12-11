import { AttributeTypeMap } from "@datadog/datadog-api-client-core";

import { AWSCloudAuthIntakeMappingType } from "./AWSCloudAuthIntakeMappingType";
import { AWSCloudAuthIntakeMappingUpdateAttributes } from "./AWSCloudAuthIntakeMappingUpdateAttributes";

/**
 * AWS intake mapping update data.
 */
export class AWSCloudAuthIntakeMappingUpdateData {
  /**
   * Attributes to update on an AWS cloud authentication intake mapping. At least one attribute must be provided.
   */
  "attributes": AWSCloudAuthIntakeMappingUpdateAttributes;
  /**
   * Optional unique identifier of the intake mapping. When provided, it must match the `intake_mapping_id` path parameter; a mismatch returns `400 Bad Request`.
   */
  "id"?: string;
  /**
   * Type identifier for AWS cloud authentication intake mapping.
   */
  "type": AWSCloudAuthIntakeMappingType;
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
      type: "AWSCloudAuthIntakeMappingUpdateAttributes",
      required: true,
    },
    id: {
      baseName: "id",
      type: "string",
    },
    type: {
      baseName: "type",
      type: "AWSCloudAuthIntakeMappingType",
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
    return AWSCloudAuthIntakeMappingUpdateData.attributeTypeMap;
  }

  public constructor() {}
}
