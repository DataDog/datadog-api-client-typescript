/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { ContainerViewEnum } from "./ContainerViewEnum";
import { OrchestrationView } from "./OrchestrationView";

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * The set of resource kinds that can be surfaced in the container orchestration widgets.
 * It doesn't include image-centric views from the Live Processes product yet.
 */

export type ContainerView =
  | OrchestrationView
  | ContainerViewEnum
  | UnparsedObject;
