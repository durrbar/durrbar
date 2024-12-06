import { Stack } from "@mui/material";

type IntroProps = {
    children?: React.ReactNode;
}

export default function Intro({ children }: IntroProps) {
    return (
        <Stack sx={{
            fontFamily: 'display',  // You'll need to define 'display' in your theme.typography
            fontSize: '1.25rem',     // text-xl in Tailwind (20px)
            lineHeight: 1.75         // leading-relaxed in Tailwind (1.75)
        }}>
            {children}
        </Stack>
    );
}