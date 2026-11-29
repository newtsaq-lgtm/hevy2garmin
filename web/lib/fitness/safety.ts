// This development branch is deliberately synthetic-only, even if deployed with inherited secrets.
export function fitnessSandbox(): boolean { return true; }
export function sandboxAllowsPath(path: string, method: string): boolean {
  return (method === "GET" || method === "HEAD") &&
    (path === "/fitness" || path === "/fitness/" || path === "/" ||
     /^\/_next\/(static|image)\//.test(path) || path === "/favicon.ico");
}
export function assertLiveAccess(): void {
  if (fitnessSandbox()) throw new Error("Fitness HQ sandbox: live access disabled");
}
