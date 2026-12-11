import { AttributeTypeMap } from "@datadog/datadog-api-client-core";

import { IssueStateChangePullRequestEvent } from "./IssueStateChangePullRequestEvent";

/**
 * The pull request event that changed the state.
 */
export class IssueStateChangePullRequest {
  /**
   * What happened to the pull request.
   */
  "event": IssueStateChangePullRequestEvent;
  /**
   * Pull request identifier.
   */
  "id": string;
  /**
   * URL of the pull request.
   */
  "url": string;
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
    event: {
      baseName: "event",
      type: "IssueStateChangePullRequestEvent",
      required: true,
    },
    id: {
      baseName: "id",
      type: "string",
      required: true,
    },
    url: {
      baseName: "url",
      type: "string",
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
    return IssueStateChangePullRequest.attributeTypeMap;
  }

  public constructor() {}
}
