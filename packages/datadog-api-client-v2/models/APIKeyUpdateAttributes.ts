/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Attributes used to update an API Key.
 */
export class APIKeyUpdateAttributes {
  /**
   * The APIKeyUpdateAttributes category.
   */
  "category"?: string;
  /**
   * Name of the API key.
   */
  "name": string;
  /**
   * Whether the API key can enroll a Private Action Runner.
   */
  "privateActionRunnerEnrollEnabled"?: boolean;
  /**
   * The APIKeyUpdateAttributes remote_config_read_enabled.
   */
  "remoteConfigReadEnabled"?: boolean;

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
    category: {
      baseName: "category",
      type: "string",
    },
    name: {
      baseName: "name",
      type: "string",
      required: true,
    },
    privateActionRunnerEnrollEnabled: {
      baseName: "private_action_runner_enroll_enabled",
      type: "boolean",
    },
    remoteConfigReadEnabled: {
      baseName: "remote_config_read_enabled",
      type: "boolean",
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
    return APIKeyUpdateAttributes.attributeTypeMap;
  }

  public constructor() {}
}
