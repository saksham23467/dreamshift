// Pure rules for a password vault's item list (web/PasswordVaults.tsx VaultPage). Tested in web/pwvault.test.ts.

/** Whether the vault list's footer toggle ("Archive (n)" / "‹ Back to the items") should be shown:
 *  always while viewing the archive (so the user can return even after the last archived item is restored or
 *  deleted for good), and in the active list whenever at least one item is archived. */
export function showArchiveFoot(archive: boolean, archived: number): boolean {
  return archive || archived > 0;
}
