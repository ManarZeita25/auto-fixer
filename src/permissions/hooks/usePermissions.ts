import { useAuthStore } from "@/auth/store/authStore";
import { useCallback } from "react";
export function usePermissions() {
  const permissions = useAuthStore((s) => s.permissions);
  const groups = useAuthStore((s) => s.groups);
  // Does the user have the page?
  const hasPage = useCallback(
    (pageKey: string) => permissions.some((p) => p.pageKey === pageKey),
    [permissions],
  );
  // Does he have a specific action on a specific page?
  const hasAction = useCallback(
    (pageKey: string, actionKey: string) =>
      permissions.some(
        (p) =>
          p.pageKey === pageKey &&
          p.hubActions.some((a) => a.actionKey === actionKey),
      ),
    [permissions],
  );
  return { permissions, groups, hasPage, hasAction };
}
