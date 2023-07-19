import { Amplify } from "aws-amplify";
import awsConfig from 'src/aws-exports';

// ----------------------------------------------------------------------

// const isLocalhost = Boolean(
//   window.location.hostname === "localhost" ||
//     // [::1] is the IPv6 localhost address.
//     window.location.hostname === "[::1]" ||
//     // 127.0.0.1/8 is considered localhost for IPv4.
//     window.location.hostname.match(
//       /^127(?:\.(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)){3}$/
//     )
// );

let hostName;

if (typeof window !== "undefined") {
  hostName = window.location.origin + '/';
}

const isRedirectSignInExist = Boolean(awsConfig.oauth.redirectSignIn.split(",").includes(hostName as string));

const isRedirectSignOutExist = Boolean(awsConfig.oauth.redirectSignOut.split(",").includes(hostName as string));

export const updatedAwsConfig = {
  ...awsConfig,
  oauth: {
    ...awsConfig.oauth,
    domain: 'auth.durrbar.com',
    redirectSignIn: isRedirectSignInExist ? hostName as string : '',
    redirectSignOut: isRedirectSignOutExist ? hostName as string : '',
  }
}

Amplify.configure({ ...updatedAwsConfig,  ssr: true });

export default Amplify;
// ----------------------------------------------------------------------