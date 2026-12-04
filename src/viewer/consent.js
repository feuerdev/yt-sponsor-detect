// SPDX-License-Identifier: GPL-3.0-only
const KEY='consent',VERSION=1;
export async function hasConsent(storage){return (await storage.get(KEY))[KEY]?.version===VERSION;}
export function giveConsent(storage){return storage.set({[KEY]:{version:VERSION}});}
export function consentGiven(changes,area){return area==='local'&&changes[KEY]?.newValue?.version===VERSION;}
