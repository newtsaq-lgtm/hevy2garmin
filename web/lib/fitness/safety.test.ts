import { describe, expect, it } from "vitest";
import { assertLiveAccess, fitnessSandbox, sandboxAllowsPath } from "./safety";
import { progress, sample } from "./sample";
describe("Fitness HQ synthetic sandbox",()=>{
  it("cannot enable live access",()=>{expect(fitnessSandbox()).toBe(true);expect(()=>assertLiveAccess()).toThrow("live access disabled");});
  it.each(["/api/cron/sync","/api/cron/webhook","/api/sync-one","/api/settings","/api/workouts","/api/session-epoch","/dashboard","/setup","/api/garmin-login"])("blocks %s",p=>expect(sandboxAllowsPath(p,"GET")).toBe(false));
  it.each(["POST","PUT","PATCH","DELETE"])("blocks %s",m=>expect(sandboxAllowsPath("/fitness",m)).toBe(false));
  it.each(["/","/fitness","/_next/static/chunk.js"])("allows %s",p=>expect(sandboxAllowsPath(p,"GET")).toBe(true));
  it("bounds progress and handles invalid inputs",()=>{expect(progress(50,100)).toBe(50);expect(progress(200,100)).toBe(100);expect(progress(-1,100)).toBe(0);expect(progress(1,0)).toBe(0);expect(progress(NaN,100)).toBe(0);});
  it("contains fictional fixture sessions",()=>expect(sample.sessions.reduce((n,s)=>n+s.sets,0)).toBe(42));
});
