// @ts-nocheck

import { useState, useEffect } from 'react';

import axios from 'src/utils/axios-old';

type AuthorizerCallback = (error: boolean, response?: any) => void;

const useEcho = () => {
  const [echoInstance, setEchoInstance] = useState<any | null>(null);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      import('pusher-js').then((PusherModule) => {
        const Pusher = PusherModule.default;
        (window as any).Pusher = Pusher;

        import('laravel-echo').then((EchoModule) => {
          const Echo = EchoModule.default;

          const echo = new Echo({
            broadcaster: 'reverb',
            key: process.env.NEXT_PUBLIC_REVERB_APP_KEY,
            authorizer: (channel: { name: string }) => ({
              authorize: (socketId: string, callback: AuthorizerCallback) => {
                axios
                  .post('/api/v1/broadcasting/auth', {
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
            wsHost: process.env.NEXT_PUBLIC_REVERB_HOST,
            wsPort: process.env.NEXT_PUBLIC_REVERB_PORT,
            wssPort: process.env.NEXT_PUBLIC_REVERB_PORT,
            forceTLS: (process.env.NEXT_PUBLIC_REVERB_SCHEME ?? 'https') === 'https',
            enabledTransports: ['ws', 'wss'],
          });

          setEchoInstance(echo);
        });
      });
    }
  }, []);

  return echoInstance;
};

export default useEcho;
