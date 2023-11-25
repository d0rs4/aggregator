export { default } from "next-auth/middleware";
export const config = { matcher: ["/profile", "/jobs"] };

//export const config = { matcher: ["^((?!\\/))$"] };

//apply nextjs only to matching routes
