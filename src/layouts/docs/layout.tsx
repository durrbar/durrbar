import { useBoolean } from "src/hooks/use-boolean";
import Header from "./header";
import { Box } from "@mui/material";
import NavDocs from "./navigation";
import { HEADER, NAV } from "../config-layout";
import { useResponsive } from "src/hooks/use-responsive";
import Scrollbar from "src/components/scrollbar/scrollbar";

// ----------------------------------------------------------------------

type Props = {
  children: React.ReactNode;
};

const SPACING = 10;

export default function DocsLayout({ children }: Props) {

  const nav = useBoolean();

  const lgUp = useResponsive('up', 'lg');

  const renderNavDocs = <NavDocs openNav={nav.value} onCloseNav={nav.onFalse} />

  return (
    <>
    <Scrollbar>
      <Header onOpenNav={nav.onTrue} />

      <Box
        sx={{
          minHeight: 1,
          display: 'flex',
          flexDirection: { xs: 'column', md: 'row' },
        }}
      >
        {renderNavDocs}

        <Box
          component="main"
          sx={{
            flexGrow: 1,
            minHeight: 1,
            display: 'flex',
            flexDirection: 'column',
            // px: 4,
            ...(!lgUp && {
              px: 4,
              py: `${HEADER.H_MOBILE + SPACING}px`,
            }),
            ...(lgUp && {
              px: 8,
              py: `${HEADER.H_DESKTOP + SPACING}px`,
              width: `calc(100% - ${NAV.W_VERTICAL}px)`,
            }),
          }}
          >
          {children}
        </Box>
      </Box>
    </Scrollbar>
    </>
  );
}
