/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { IssueUserReference } from "./IssueUserReference";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * The user who changed the state. Its `user` resource is included when the caller has the `user_access_read`
 * permission and the user exists.
 * Absent when Error Tracking changed the state: `reason` says why.
 */
export class IssueStateChangeAuthorRelationship {
  /**
   * A reference to a user, such as the user the issue is assigned to.
   */
  "data": IssueUserReference;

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
    data: {
      baseName: "data",
      type: "IssueUserReference",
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
    return IssueStateChangeAuthorRelationship.attributeTypeMap;
  }

  public constructor() {}
}
