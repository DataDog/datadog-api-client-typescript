/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { IssueTeamReferenceMeta } from "./IssueTeamReferenceMeta";
import { IssueTeamType } from "./IssueTeamType";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * A team that owns the issue.
 */
export class IssueTeamReference {
  /**
   * Team identifier.
   */
  "id": string;
  /**
   * Details of the team's ownership of the issue.
   */
  "meta"?: IssueTeamReferenceMeta;
  /**
   * Type of the object.
   */
  "type": IssueTeamType;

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
    id: {
      baseName: "id",
      type: "string",
      required: true,
    },
    meta: {
      baseName: "meta",
      type: "IssueTeamReferenceMeta",
    },
    type: {
      baseName: "type",
      type: "IssueTeamType",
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
    return IssueTeamReference.attributeTypeMap;
  }

  public constructor() {}
}
