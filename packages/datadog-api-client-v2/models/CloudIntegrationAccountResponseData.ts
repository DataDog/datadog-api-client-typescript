/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { CloudIntegrationAccountResponseAttributes } from "./CloudIntegrationAccountResponseAttributes";
import { CloudIntegrationAccountType } from "./CloudIntegrationAccountType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Data envelope of a cloud integration account, including server-assigned identity.
 */
export class CloudIntegrationAccountResponseData {
  /**
   * Attributes of a cloud integration account returned in responses. Secrets are never returned.
   */
  "attributes": CloudIntegrationAccountResponseAttributes;
  /**
   * Server-generated unique identifier of the cloud integration account.
   */
  "id": string;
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
      type: "CloudIntegrationAccountResponseAttributes",
      required: true,
    },
    id: {
      baseName: "id",
      type: "string",
      required: true,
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
    return CloudIntegrationAccountResponseData.attributeTypeMap;
  }

  public constructor() {}
}
