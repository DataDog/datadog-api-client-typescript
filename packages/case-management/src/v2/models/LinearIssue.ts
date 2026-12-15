import { AttributeTypeMap } from "@datadog/datadog-api-client-core";

import { LinearIssueResult } from "./LinearIssueResult";

/**
 * Linear issue attached to work item.
 */
export class LinearIssue {
  /**
   * Error message returned when Linear rejected the issue creation request.
   */
  "errorMessage"?: string;
  /**
   * Linear issue information.
   */
  "result"?: LinearIssueResult;
  /**
   * Status of the workflow that created the Linear issue, for example `IN_PROGRESS`, `COMPLETED` or `FAILED`. A plain string, so new values do not break SDK parsing.
   */
  "status"?: string;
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
    errorMessage: {
      baseName: "error_message",
      type: "string",
    },
    result: {
      baseName: "result",
      type: "LinearIssueResult",
    },
    status: {
      baseName: "status",
      type: "string",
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
    return LinearIssue.attributeTypeMap;
  }

  public constructor() {}
}
