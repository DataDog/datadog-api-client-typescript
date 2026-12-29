/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { SecurityMonitoringContentPackActivation } from "./SecurityMonitoringContentPackActivation";
import { SecurityMonitoringContentPackIntegrationStatus } from "./SecurityMonitoringContentPackIntegrationStatus";
import { SecurityMonitoringContentPackThreatIntelDetailsType } from "./SecurityMonitoringContentPackThreatIntelDetailsType";
import { SecurityMonitoringContentPackTimestampBucket } from "./SecurityMonitoringContentPackTimestampBucket";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Details for a threat intelligence content pack.
 */
export class SecurityMonitoringContentPackThreatIntelDetails {
  /**
   * The activation status of a content pack.
   */
  "cpActivation": SecurityMonitoringContentPackActivation;
  /**
   * Timestamp bucket indicating when logs were last collected.
   */
  "dataLastSeen": SecurityMonitoringContentPackTimestampBucket | null;
  /**
   * The installation status of the related integration.
   */
  "integrationInstalledStatus": SecurityMonitoringContentPackIntegrationStatus | null;
  /**
   * Type for threat intelligence content pack details.
   */
  "type": SecurityMonitoringContentPackThreatIntelDetailsType;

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
    cpActivation: {
      baseName: "cp_activation",
      type: "SecurityMonitoringContentPackActivation",
      required: true,
    },
    dataLastSeen: {
      baseName: "data_last_seen",
      type: "SecurityMonitoringContentPackTimestampBucket",
      required: true,
    },
    integrationInstalledStatus: {
      baseName: "integration_installed_status",
      type: "SecurityMonitoringContentPackIntegrationStatus",
      required: true,
    },
    type: {
      baseName: "type",
      type: "SecurityMonitoringContentPackThreatIntelDetailsType",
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
    return SecurityMonitoringContentPackThreatIntelDetails.attributeTypeMap;
  }

  public constructor() {}
}
