'use client';

import axios from 'axios';
import { useEffect, useState } from 'react';
import Iconify from 'src/components/iconify';
import { Button, Typography } from '@mui/material';

type IStatus = {
  indicator?: string;
  description?: string;
};

export default function AtlassianStatus() {
  const [status, setStatus] = useState<IStatus>();

  useEffect(() => {
    const getData = async () => {
      const { data } = await axios('https://durrbar.statuspage.io/api/v2/status.json');
      // eslint-disable-next-line react-hooks/exhaustive-deps
      if (data) setStatus(data?.status);
    };
    getData();
  });

  let color: 'inherit' | 'primary' | 'secondary' | 'success' | 'error' | 'info' | 'warning';

  switch (status?.indicator) {
    case 'critical':
      color = 'error';
      break;
    case 'major':
      color = 'warning';
      break;
    case 'minor':
      color = 'secondary';
      break;
    case 'none':
      color = 'primary';
      break;
    default:
      color = 'inherit';
      break;
  }

  return (
    <>
      <Button variant="text" href="https://durrbar.statuspage.io/" target="_blank">
        <Typography
          color={color}
          display="flex"
          fontWeight="800"
          variant="subtitle2"
          alignItems="center"
          sx={{ px: 1 }}
        >
          {status === undefined ? (
            'Loading status...'
          ) : (
            <>
              <Iconify icon="material-symbols:circle" width={'8'} />
              &nbsp;&nbsp;{status?.description}
            </>
          )}
        </Typography>
      </Button>
    </>
  );
}
