import { Stack } from '@mui/material';

import { Heading } from './heading';

type Props = {
    children: React.ReactNode;
};

export default function YouWillLearn({ children }: Props) {
    return (
        <Stack
            sx={(theme) => ({
                px: 4,
                pb: 4,
                borderRadius: 2,
                bgcolor: theme.vars.palette.background.neutral,
                my: 4,
            })}
        >
            <Heading
                variant="h3"
            // isPageAnchor={false}
            >
                You will learn
            </Heading>
            {children}
        </Stack>
    );
}
