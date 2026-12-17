/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { ModelLabRunType } from "./ModelLabRunType";
import { ModelLabRunUpdateDataAttributesRequest } from "./ModelLabRunUpdateDataAttributesRequest";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Data object for updating a Model Lab run.
 */
export class ModelLabRunUpdateDataRequest {
  /**
   * Attributes for updating a Model Lab run.
   */
  "attributes": ModelLabRunUpdateDataAttributesRequest;
  /**
   * The ID of the run. It must match the `run_id` path parameter.
   */
  "id": string;
  /**
   * The JSON:API type for a Model Lab run resource.
   */
  "type": ModelLabRunType;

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
      type: "ModelLabRunUpdateDataAttributesRequest",
      required: true,
    },
    id: {
      baseName: "id",
      type: "string",
      required: true,
    },
    type: {
      baseName: "type",
      type: "ModelLabRunType",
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
    return ModelLabRunUpdateDataRequest.attributeTypeMap;
  }

  public constructor() {}
}
