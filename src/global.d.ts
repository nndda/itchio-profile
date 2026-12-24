export interface Data {
  username: string,

  port?: number,

  data?: {
    [key: string]: any,
  },

  build?: {
    assetsBuildHook?: "jsdelivr" | ( (path: string) => string ),

    css?(src: string, ctx: "development" | "production"): string | Promise<string>,

    html?(src: string, ctx: "development" | "production"): string | Promise<string>,
  },
}
