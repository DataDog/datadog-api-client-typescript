/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { CloudIntegrationAccountType } from "./CloudIntegrationAccountType";
import { CloudIntegrationAccountUpdateAttributes } from "./CloudIntegrationAccountUpdateAttributes";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Data envelope for updating a cloud integration account.
 */
export class CloudIntegrationAccountUpdateData {
  /**
   * Writable attributes used to update a cloud integration account. Only the attributes provided are changed.
   */
  "attributes"?: CloudIntegrationAccountUpdateAttributes;
  /**
   * Unique identifier of the cloud integration account to update.
   */
  "id"?: string;
  /**
   * The type of the cloud integration account resource. Always `account`.
   */
  "type": CloudIntegrationAccountType;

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
      type: "CloudIntegrationAccountUpdateAttributes",
    },
    id: {
      baseName: "id",
      type: "string",
    },
    type: {
      baseName: "type",
      type: "CloudIntegrationAccountType",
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
    return CloudIntegrationAccountUpdateData.attributeTypeMap;
  }

  public constructor() {}
}
