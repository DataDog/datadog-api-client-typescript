/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { IssueState } from "./IssueState";
import { IssueStateChangeByPullRequestLinkReason } from "./IssueStateChangeByPullRequestLinkReason";
import { IssueStateChangePullRequest } from "./IssueStateChangePullRequest";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * A state change caused by a pull request linked to the issue, such as the merge of a fix.
 */
export class IssueStateChangeByPullRequestLinkAttributes {
  /**
   * Timestamp of the state change.
   */
  "createdAt": Date;
  /**
   * State of the issue
   */
  "next": IssueState;
  /**
   * State of the issue
   */
  "previous": IssueState;
  /**
   * The pull request event that changed the state.
   */
  "pullRequest"?: IssueStateChangePullRequest;
  /**
   * Why the issue state changed.
   */
  "reason": IssueStateChangeByPullRequestLinkReason;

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
    createdAt: {
      baseName: "created_at",
      type: "Date",
      required: true,
      format: "date-time",
    },
    next: {
      baseName: "next",
      type: "IssueState",
      required: true,
    },
    previous: {
      baseName: "previous",
      type: "IssueState",
      required: true,
    },
    pullRequest: {
      baseName: "pull_request",
      type: "IssueStateChangePullRequest",
    },
    reason: {
      baseName: "reason",
      type: "IssueStateChangeByPullRequestLinkReason",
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
    return IssueStateChangeByPullRequestLinkAttributes.attributeTypeMap;
  }

  public constructor() {}
}
