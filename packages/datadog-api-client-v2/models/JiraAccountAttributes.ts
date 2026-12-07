/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { JiraAccountExternalUserAccount } from "./JiraAccountExternalUserAccount";
import { JiraAccountStatus } from "./JiraAccountStatus";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Attributes of a Jira account
 */
export class JiraAccountAttributes {
  /**
   * The ID of the Atlassian OAuth 2.0 account linked to this Jira account. Only present for accounts connected with OAuth 2.0.
   */
  "atlassianOauthAccountId"?: string;
  /**
   * The Atlassian cloud ID of the Jira site. Only present for accounts connected with OAuth 2.0.
   */
  "cloudId"?: string;
  /**
   * The consumer key for the Jira account. Null for accounts connected with OAuth 2.0.
   */
  "consumerKey": string | null;
  /**
   * The Atlassian user that authorized the OAuth 2.0 connection. Only present for accounts connected with OAuth 2.0.
   */
  "externalUserAccount"?: JiraAccountExternalUserAccount;
  /**
   * Timestamp when the OAuth 2.0 connection was installed. Only present for accounts connected with OAuth 2.0.
   */
  "installedAt"?: Date;
  /**
   * The URL of the Jira instance
   */
  "instanceUrl": string;
  /**
   * Timestamp of the last webhook received
   */
  "lastWebhookTimestamp"?: Date;
  /**
   * Status of the OAuth 2.0 connection for a Jira account. Only present for accounts connected with OAuth 2.0.
   */
  "status"?: JiraAccountStatus;
  /**
   * Details about the status of the OAuth 2.0 connection, such as the reason for an error.
   */
  "statusMessage"?: string;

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
    atlassianOauthAccountId: {
      baseName: "atlassian_oauth_account_id",
      type: "string",
      format: "uuid",
    },
    cloudId: {
      baseName: "cloud_id",
      type: "string",
      format: "uuid",
    },
    consumerKey: {
      baseName: "consumer_key",
      type: "string",
      required: true,
    },
    externalUserAccount: {
      baseName: "external_user_account",
      type: "JiraAccountExternalUserAccount",
    },
    installedAt: {
      baseName: "installed_at",
      type: "Date",
      format: "date-time",
    },
    instanceUrl: {
      baseName: "instance_url",
      type: "string",
      required: true,
    },
    lastWebhookTimestamp: {
      baseName: "last_webhook_timestamp",
      type: "Date",
      format: "date-time",
    },
    status: {
      baseName: "status",
      type: "JiraAccountStatus",
    },
    statusMessage: {
      baseName: "status_message",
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
    return JiraAccountAttributes.attributeTypeMap;
  }

  public constructor() {}
}
