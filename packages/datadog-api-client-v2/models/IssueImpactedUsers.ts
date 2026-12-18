/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { IssueImpactedUsersAttributes } from "./IssueImpactedUsersAttributes";
import { IssueImpactedUsersType } from "./IssueImpactedUsersType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * The users affected by an issue over the requested time window.
 */
export class IssueImpactedUsers {
  /**
   * The users affected by the issue in the time window, from the errors' `usr.id` attribute. Errors without a
   * user aren't counted.
   */
  "attributes": IssueImpactedUsersAttributes;
  /**
   * Identifier of the issue.
   */
  "id": string;
  /**
   * Type of the object.
   */
  "type": IssueImpactedUsersType;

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
      type: "IssueImpactedUsersAttributes",
      required: true,
    },
    id: {
      baseName: "id",
      type: "string",
      required: true,
    },
    type: {
      baseName: "type",
      type: "IssueImpactedUsersType",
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
    return IssueImpactedUsers.attributeTypeMap;
  }

  public constructor() {}
}
