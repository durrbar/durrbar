import { Stack, Fab } from "@mui/material";
import { useSettingsContext } from 'src/components/settings';
import Iconify from 'src/components/iconify/iconify';
import { varHover } from "src/components/animate";
import { m } from "framer-motion";



export default function ThemeMode() {
    const settings = useSettingsContext();

    const value = settings.themeModeType;

    const options = ['light', 'system', 'dark'];

    const icons= ['line-md:sun-rising-filled-loop', 'iconoir:pc-check', 'line-md:moon-loop'];

    const onChange= (newValue: string) => settings.onUpdate('themeModeType', newValue);

    return(
      <>
      <Stack direction="row" spacing={2}>
        {options.map((option, index) => {
          const selected = value === option;

          return (
            <Fab 
              key={option}
              color="warning"
              component={m.button} 
              whileTap="tap"
              whileHover="hover"
              variants={varHover()} 
              variant={selected ? "circular" : "outlined"}
              onClick={() => onChange(option)}
              size="small">
              <Iconify  icon={index === 0 ? icons[0] : index === 1 ? icons[1] : icons[2]} />
            </Fab>
          )
        })}
      </Stack>
      </>
    )
}