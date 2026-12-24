/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { CustomTopologyMapTileDefRequest } from "./CustomTopologyMapTileDefRequest";
import { DataObservabilityLineageTopologyRequest } from "./DataObservabilityLineageTopologyRequest";
import { DataStreamsTopologyRequest } from "./DataStreamsTopologyRequest";
import { NetworkPathTopologyRequest } from "./NetworkPathTopologyRequest";
import { ServiceMapTopologyRequest } from "./ServiceMapTopologyRequest";

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * Topology request or list of custom topology requests to display in the widget.
 */

export type TopologyMapWidgetDefinitionRequests =
  | [ServiceMapTopologyRequest]
  | [DataStreamsTopologyRequest]
  | [NetworkPathTopologyRequest]
  | [DataObservabilityLineageTopologyRequest]
  | Array<CustomTopologyMapTileDefRequest>
  | UnparsedObject;
