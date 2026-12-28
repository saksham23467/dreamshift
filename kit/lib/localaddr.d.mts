export type RangeKind = 'machine' | 'network' | 'special' | 'nofetch';
/** The one table of addresses that are this machine, a network behind it, or no public host: [first, prefix length, kind]. */
export const ADDRESS_RANGES: { v4: ReadonlyArray<readonly [string, number, RangeKind]>; v6: ReadonlyArray<readonly [string, number, RangeKind]> };
/** Whether a host (as in a URL: IPv6 in brackets or not, any case, a trailing dot) is this machine itself. */
export function isThisMachine(host: string): boolean;
/** Whether a host (as in a URL) is this machine or on a network behind it. */
export function isLocalNetwork(host: string): boolean;
/** isLocalNetwork as a function `isLocal(host)` of a PAC script. */
export function localPacFunction(): string;
