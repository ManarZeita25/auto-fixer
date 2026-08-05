export type UserPermission = {
  pageKey: string;
  hubActions: HubAction[];
};
export type HubAction = {
  actionKey: string;
  actionName: string;
};

export type UserGroup = {
  id: number;
  groupName: string;
};
