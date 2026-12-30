/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { CommitmentsGcpMetadataExportState } from "./CommitmentsGcpMetadataExportState";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Health of the committed use discount metadata export of a GCP billing account.
 */
export class CommitmentsGcpMetadataExportStatus {
  /**
   * The GCP billing account ID.
   */
  "billingAccountId": string;
  /**
   * Error codes reported for the metadata export. Omitted when there are none.
   */
  "errorCodes"?: Array<number>;
  /**
   * State of the committed use discount metadata export of a GCP billing account.
   */
  "status": CommitmentsGcpMetadataExportState;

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
    billingAccountId: {
      baseName: "billing_account_id",
      type: "string",
      required: true,
    },
    errorCodes: {
      baseName: "error_codes",
      type: "Array<number>",
    },
    status: {
      baseName: "status",
      type: "CommitmentsGcpMetadataExportState",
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
    return CommitmentsGcpMetadataExportStatus.attributeTypeMap;
  }

  public constructor() {}
}
