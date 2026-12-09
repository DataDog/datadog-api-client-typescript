/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Attributes of an external tool action connection binding.
 */
export class SecurityAgentActionConnectionAttributes {
  /**
   * Workflow Automation action connection UUID bound to this external source.
   */
  "connectionId": string;
  /**
   * Timestamp when this binding was created.
   */
  "createdAt"?: Date;
  /**
   * Timestamp when Bits Security Analyst last invoked this connection, or `null` if never used.
   */
  "lastUse"?: Date;
  /**
   * Timestamp when this binding was last updated.
   */
  "updatedAt"?: Date;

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
    connectionId: {
      baseName: "connection_id",
      type: "string",
      required: true,
      format: "uuid",
    },
    createdAt: {
      baseName: "created_at",
      type: "Date",
      format: "date-time",
    },
    lastUse: {
      baseName: "last_use",
      type: "Date",
      format: "date-time",
    },
    updatedAt: {
      baseName: "updated_at",
      type: "Date",
      format: "date-time",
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
    return SecurityAgentActionConnectionAttributes.attributeTypeMap;
  }

  public constructor() {}
}
