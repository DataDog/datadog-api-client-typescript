import { UnparsedObject } from "@datadog/datadog-api-client-core";

import { TeamHierarchyMemberTeam } from "./TeamHierarchyMemberTeam";
import { TeamHierarchyMemberUser } from "./TeamHierarchyMemberUser";

/**
 * An included user or team, distinguished by resource type.
 */
export type TeamHierarchyMemberIncluded =
  | TeamHierarchyMemberUser
  | TeamHierarchyMemberTeam
  | UnparsedObject;
