import { configureEcho } from '@laravel/echo-react';

import axios from 'src/utils/axios-old';

type AuthorizerCallback = (error: boolean, response?: any) => void;

if (typeof window !== 'undefined') {
  configureEcho({
    broadcaster: "reverb",
    key: process.env.NEXT_PUBLIC_REVERB_APP_KEY,
    wsHost: process.env.NEXT_PUBLIC_REVERB_HOST,
    wsPort: Number(process.env.NEXT_PUBLIC_REVERB_PORT),
    wssPort: Number(process.env.NEXT_PUBLIC_REVERB_PORT),
    forceTLS: (process.env.NEXT_PUBLIC_REVERB_SCHEME ?? 'https') === 'https',
    enabledTransports: ['ws', 'wss'],
    authEndpoint: process.env.NEXT_PUBLIC_REVERB_AUTH_ENDPOINT,
    authorizer: (channel: { name: string }) => ({
      authorize: (socketId: string, callback: AuthorizerCallback) => {
        axios
          .post(process.env.NEXT_PUBLIC_REVERB_AUTH_ENDPOINT || '/broadcasting/auth', {
            socket_id: socketId,
            channel_name: channel.name,
          })
          .then((response) => {
            callback(false, response.data);
          })
          .catch((error) => {
            callback(true, error);
          });
      },
    }),
  })
};

export * from '@laravel/echo-react';