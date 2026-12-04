/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { AttributeTypeMap, Int64 } from "../../datadog-api-client-common/util";

/**
 * Identity-provider attributes associated with the entity.
 * Every field is optional and only present when the underlying identity source provides it.
 * Array-valued fields can hold multiple values when several identity sources map to the same entity.
 */
export class SecurityEntityIdentityAttributes {
  /**
   * Account statuses reported by identity providers.
   */
  "accountStatus"?: Array<string>;
  /**
   * Account status details reported by identity providers.
   */
  "accountStatusDetail"?: Array<string>;
  /**
   * Timestamps at which the identity was created, one per identity source.
   */
  "creationTime"?: Array<Int64>;
  /**
   * Departments reported by identity providers.
   */
  "department"?: Array<string>;
  /**
   * Identity providers that surfaced this entity.
   */
  "identitySource"?: Array<string>;
  /**
   * Job titles reported by identity providers.
   */
  "jobTitle"?: Array<string>;
  /**
   * Timestamps of the last password change, one per identity source.
   */
  "lastPasswordChange"?: Array<Int64>;
  /**
   * Timestamps at which the identity was last seen, one per identity source.
   */
  "lastSeen"?: Array<Int64>;
  /**
   * MFA enforcement flags reported by identity providers.
   */
  "mfaEnforced"?: Array<string>;
  /**
   * MFA enrollment flags reported by identity providers.
   */
  "mfaEnrolled"?: Array<string>;
  /**
   * Office locations reported by identity providers.
   */
  "officeLocation"?: Array<string>;
  /**
   * Principal identifier used by the identity provider.
   */
  "principalId"?: string;
  /**
   * User types reported by identity providers.
   */
  "userType"?: Array<string>;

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
    accountStatus: {
      baseName: "accountStatus",
      type: "Array<string>",
    },
    accountStatusDetail: {
      baseName: "accountStatusDetail",
      type: "Array<string>",
    },
    creationTime: {
      baseName: "creationTime",
      type: "Array<number>",
      format: "int64",
    },
    department: {
      baseName: "department",
      type: "Array<string>",
    },
    identitySource: {
      baseName: "identitySource",
      type: "Array<string>",
    },
    jobTitle: {
      baseName: "jobTitle",
      type: "Array<string>",
    },
    lastPasswordChange: {
      baseName: "lastPasswordChange",
      type: "Array<number>",
      format: "int64",
    },
    lastSeen: {
      baseName: "lastSeen",
      type: "Array<number>",
      format: "int64",
    },
    mfaEnforced: {
      baseName: "mfaEnforced",
      type: "Array<string>",
    },
    mfaEnrolled: {
      baseName: "mfaEnrolled",
      type: "Array<string>",
    },
    officeLocation: {
      baseName: "officeLocation",
      type: "Array<string>",
    },
    principalId: {
      baseName: "principalId",
      type: "string",
    },
    userType: {
      baseName: "userType",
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
    return SecurityEntityIdentityAttributes.attributeTypeMap;
  }

  public constructor() {}
}
