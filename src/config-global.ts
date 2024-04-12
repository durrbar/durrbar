// routes
import { paths } from 'src/routes/paths';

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