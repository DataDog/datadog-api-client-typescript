import { AttributeTypeMap } from "@datadog/datadog-api-client-core";

import { IssueTeamOwnershipReason } from "./IssueTeamOwnershipReason";

/**
 * Details of the team's ownership of the issue.
 */
export class IssueTeamReferenceMeta {
  /**
   * Why the team owns the issue: `manual` when a user added it, `codeowners` from the repository's CODEOWNERS file,
   * or `attribute` from the `team` attribute of the issue's errors.
   */
  "reason": IssueTeamOwnershipReason;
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
    reason: {
      baseName: "reason",
      type: "IssueTeamOwnershipReason",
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
    return IssueTeamReferenceMeta.attributeTypeMap;
  }

  public constructor() {}
}
