/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Action connection attributes.
 */
export class ActionPlatformConnectionAttributes {
  /**
   * Whether the caller may resolve credentials.
   */
  "actingUserCanResolve"?: boolean;
  /**
   * Creation timestamp.
   */
  "createdAt"?: string;
  /**
   * Connection description.
   */
  "description"?: string;
  /**
   * Connection environment.
   */
  "environment"?: string;
  /**
   * External secrets manager configuration.
   */
  "externalSecretsManager"?: { [key: string]: any };
  /**
   * Integration-specific connection configuration.
   */
  "integration"?: { [key: string]: any };
  /**
   * Whether the connection is a favorite.
   */
  "isFavorite"?: boolean;
  /**
   * Last update timestamp.
   */
  "lastUpdated"?: string;
  /**
   * Connection name.
   */
  "name"?: string;
  /**
   * Runner identifier.
   */
  "runnerId"?: string;
  /**
   * Connection tags.
   */
  "tags"?: Array<string>;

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
    actingUserCanResolve: {
      baseName: "acting_user_can_resolve",
      type: "boolean",
    },
    createdAt: {
      baseName: "created_at",
      type: "string",
    },
    description: {
      baseName: "description",
      type: "string",
    },
    environment: {
      baseName: "environment",
      type: "string",
    },
    externalSecretsManager: {
      baseName: "external_secrets_manager",
      type: "{ [key: string]: any; }",
    },
    integration: {
      baseName: "integration",
      type: "{ [key: string]: any; }",
    },
    isFavorite: {
      baseName: "is_favorite",
      type: "boolean",
    },
    lastUpdated: {
      baseName: "last_updated",
      type: "string",
    },
    name: {
      baseName: "name",
      type: "string",
    },
    runnerId: {
      baseName: "runner_id",
      type: "string",
    },
    tags: {
      baseName: "tags",
      type: "Array<string>",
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
    return ActionPlatformConnectionAttributes.attributeTypeMap;
  }

  public constructor() {}
}
