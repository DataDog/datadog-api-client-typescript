/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { IssueStateChangePullRequestEvent } from "./IssueStateChangePullRequestEvent";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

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
