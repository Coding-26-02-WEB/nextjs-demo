import { auth } from "./app/lib/auth/server";

// Profile and team are one segment below the language prefix.
export default auth.middleware({ loginUrl: "./auth/sign-in" });

export const config = {
    matcher: ["/:lang/team", "/:lang/profile"]
}
