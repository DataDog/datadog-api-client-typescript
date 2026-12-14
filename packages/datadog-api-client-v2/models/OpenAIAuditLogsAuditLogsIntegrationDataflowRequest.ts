/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Audit logs from the OpenAI API Platform, covering API key, project, service account, user, invite, and login activity, along with role assignments, groups, SSO and SCIM, IP allowlist, certificate, and rate limit changes. Use them to investigate administrative activity in [Log Management](https://docs.datadoghq.com/logs/) and build detections in [Cloud SIEM](https://docs.datadoghq.com/security/cloud_siem/). Requires audit logging to be enabled in the OpenAI organization. Without it, this dataflow collects no data. Events older than 18 hours are not imported.
 */
export class OpenAIAuditLogsAuditLogsIntegrationDataflowRequest {
  /**
   * Whether Datadog collects this data. Required on create. Set to `true` to collect audit logs or `false` to stop collection.
   */
  "enabled": boolean;

  /**
   * @ignore
   */
  "_unparsed"?: boolean;

  /**
   * @ignore
   */
  static readonly attributeTypeMap: AttributeTypeMap = {
    enabled: {
      baseName: "enabled",
      type: "boolean",
      required: true,
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return OpenAIAuditLogsAuditLogsIntegrationDataflowRequest.attributeTypeMap;
  }

  public constructor() {}
}
