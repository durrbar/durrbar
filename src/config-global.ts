import { paths } from 'src/routes/paths';

import packageJson from '../package.json';

// API
// ----------------------------------------------------------------------

export const HOST_API = process.env.NEXT_PUBLIC_HOST_API;
export const ASSETS_API = process.env.NEXT_PUBLIC_ASSETS_API;
export const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL

export const MAPBOX_API = process.env.NEXT_PUBLIC_MAPBOX_API;

export const GOOGLE_MAP_API = process.env.NEXT_PUBLIC_MAP_API;

// ROOT PATH AFTER LOGIN SUCCESSFUL
export const PATH_AFTER_LOGIN = paths.dashboard.root; // as '/dashboard'

// PUBLIC ASSETS URL
// export const assetsUrl = process.env.NEXT_PUBLIC_ASSETS_URL;

// ----------------------------------------------------------------------

export type ConfigValue = {
    isStaticExport: boolean;
    site: {
        name: string;
        serverUrl: string;
        assetURL: string;
        basePath: string;
        version: string;
    };
    auth: {
        method: 'jwt' | 'amplify' | 'firebase' | 'supabase' | 'auth0';
        skip: boolean;
        redirectPath: string;
    };
    mapbox: {
        apiKey: string;
    };
    firebase: {
        appId: string;
        apiKey: string;
        projectId: string;
        authDomain: string;
        storageBucket: string;
        measurementId: string;
        messagingSenderId: string;
    };
    amplify: { userPoolId: string; userPoolWebClientId: string; region: string };
    auth0: { clientId: string; domain: string; callbackUrl: string };
    supabase: { url: string; key: string };
};

// ----------------------------------------------------------------------

export const CONFIG: ConfigValue = {
    site: {
        name: 'Durrbar',
        serverUrl: process.env.NEXT_PUBLIC_SERVER_URL ?? '',
        assetURL: process.env.NEXT_PUBLIC_ASSET_URL ?? '',
        basePath: process.env.NEXT_PUBLIC_BASE_PATH ?? '',
        version: packageJson.version,
    },
    isStaticExport: false,
    /**
     * Auth
     * @method jwt | amplify | firebase | supabase | auth0
     */
    auth: {
        method: 'jwt',
        skip: false,
        redirectPath: paths.dashboard.root,
    },
    /**
     * Mapbox
     */
    mapbox: {
        apiKey: process.env.NEXT_PUBLIC_MAPBOX_API_KEY ?? '',
    },
    /**
     * Firebase
     */
    firebase: {
        apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY ?? '',
        authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN ?? '',
        projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID ?? '',
        storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET ?? '',
        messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID ?? '',
        appId: process.env.NEXT_PUBLIC_FIREBASE_APPID ?? '',
        measurementId: process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID ?? '',
    },
    /**
     * Amplify
     */
    amplify: {
        userPoolId: process.env.NEXT_PUBLIC_AWS_AMPLIFY_USER_POOL_ID ?? '',
        userPoolWebClientId: process.env.NEXT_PUBLIC_AWS_AMPLIFY_USER_POOL_WEB_CLIENT_ID ?? '',
        region: process.env.NEXT_PUBLIC_AWS_AMPLIFY_REGION ?? '',
    },
    /**
     * Auth0
     */
    auth0: {
        clientId: process.env.NEXT_PUBLIC_AUTH0_CLIENT_ID ?? '',
        domain: process.env.NEXT_PUBLIC_AUTH0_DOMAIN ?? '',
        callbackUrl: process.env.NEXT_PUBLIC_AUTH0_CALLBACK_URL ?? '',
    },
    /**
     * Supabase
     */
    supabase: {
        url: process.env.NEXT_PUBLIC_SUPABASE_URL ?? '',
        key: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? '',
    },
};
