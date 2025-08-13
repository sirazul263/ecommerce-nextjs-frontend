import { GetServerSidePropsContext, GetServerSidePropsResult } from "next";

type GSSP<P> = (
  context: GetServerSidePropsContext
) => Promise<GetServerSidePropsResult<P>>;

interface AuthOptions {
  requiresAuth?: boolean; // true if the page needs login
  authOnly?: boolean; // true if page should not be accessed when logged in (sign-in, register)
  redirectIfAuthenticatedTo?: string; // optional redirect for authOnly pages
  redirectIfNotAuthenticatedTo?: string; // optional redirect for protected pages
}

export function authCheck<P>(gssp: GSSP<P>, options: AuthOptions = {}) {
  return async (
    context: GetServerSidePropsContext
  ): Promise<GetServerSidePropsResult<P>> => {
    const { req } = context;
    const token = req.cookies?.authToken || null;

    const {
      requiresAuth = false,
      authOnly = false,
      redirectIfAuthenticatedTo = "/",
      redirectIfNotAuthenticatedTo = "/login",
    } = options;

    // Redirect non-authenticated users from protected pages
    if (requiresAuth && !token) {
      return {
        redirect: {
          destination: redirectIfNotAuthenticatedTo,
          permanent: false,
        },
      };
    }

    // Redirect authenticated users from auth-only pages
    if (authOnly && token) {
      return {
        redirect: {
          destination: redirectIfAuthenticatedTo,
          permanent: false,
        },
      };
    }

    // Continue to original getServerSideProps
    return await gssp(context);
  };
}
