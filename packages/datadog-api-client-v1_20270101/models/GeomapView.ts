/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { GeomapViewCustomExtent } from "./GeomapViewCustomExtent";
import { GeomapViewFocus } from "./GeomapViewFocus";

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * Geomap View.
 */

export type GeomapView =
  | GeomapViewFocus
  | GeomapViewCustomExtent
  | UnparsedObject;
