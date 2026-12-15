import { AttributeTypeMap } from "@datadog/datadog-api-client-core";

import { GithubAppType } from "./GithubAppType";
import { GithubAppUpdateGithubAppId } from "./GithubAppUpdateGithubAppId";
import { GithubAppUpdateGithubInstallationId } from "./GithubAppUpdateGithubInstallationId";
import { GithubAppUpdateHostname } from "./GithubAppUpdateHostname";
import { GithubAppUpdatePrivateKey } from "./GithubAppUpdatePrivateKey";

/**
 * Update to GitHub App credentials.
 */
export class GithubAppUpdate {
  /**
   * The numeric ID of your GitHub App, found on the app settings page.
   */
  "githubAppId"?: GithubAppUpdateGithubAppId;
  /**
   * The installation ID from the URL after installing the app on your org: github.com/organizations/{org}/settings/installations/{id}
   */
  "githubInstallationId"?: GithubAppUpdateGithubInstallationId;
  /**
   * Override for GitHub Enterprise Server (leave blank for github.com).
   */
  "hostname"?: GithubAppUpdateHostname;
  /**
   * PEM-encoded RSA private key generated from the GitHub App settings page.
   */
  "privateKey"?: GithubAppUpdatePrivateKey;
  /**
   * The credential type for `GithubApp`.
   */
  "type": GithubAppType;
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
    githubAppId: {
      baseName: "github_app_id",
      type: "GithubAppUpdateGithubAppId",
    },
    githubInstallationId: {
      baseName: "github_installation_id",
      type: "GithubAppUpdateGithubInstallationId",
    },
    hostname: {
      baseName: "hostname",
      type: "GithubAppUpdateHostname",
    },
    privateKey: {
      baseName: "private_key",
      type: "GithubAppUpdatePrivateKey",
    },
    type: {
      baseName: "type",
      type: "GithubAppType",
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
    return GithubAppUpdate.attributeTypeMap;
  }

  public constructor() {}
}
