import type { PaperProps } from '@mui/material/Paper';
import type { DialogProps } from '@mui/material/Dialog';

import { m, AnimatePresence } from 'framer-motion';

import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Dialog from '@mui/material/Dialog';

import { varFade } from 'src/components/animate';

// ----------------------------------------------------------------------

export default function CheckoutOrderComplete({ open, children }: DialogProps) {
  return (
    <AnimatePresence>
      {open && (
        <Dialog
          fullWidth
          fullScreen
          open={open}
          sx={{ bgcolor: 'background.default', borderRadius: 1 }}
          PaperComponent={(props: PaperProps) => (
            <Box
              component={m.div}
              {...varFade({
                distance: 120,
                durationIn: 0.32,
                durationOut: 0.24,
                easeIn: 'easeInOut',
              }).inUp}
              sx={{
                width: 1,
                height: 1,
                p: { md: 3 },
                bgcolor: 'background.default',
              }}
            >
              <Paper sx={{ bgcolor: 'background.default', borderRadius: 1 }} {...props}>
                {props.children}
              </Paper>
            </Box>
          )}
        >
          {children}
        </Dialog>
      )}
    </AnimatePresence>
  );
}
