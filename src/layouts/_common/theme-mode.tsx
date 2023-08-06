import { ButtonGroup } from "@mui/material";
import { useSettingsContext } from 'src/components/settings';
import ModeBaseOptions from "../main/mode-change";



export default function ThemeMode() {
    const settings = useSettingsContext()

    return(
      <>
      <ButtonGroup variant="outlined" color="warning" sx={{ mt: { xs: 5, lg: 10 } }}>
        <ModeBaseOptions
          value={settings.themeModeType}
          onChange={(newValue: string) => settings.onUpdate('themeModeType', newValue)}
          options={['light', 'system', 'dark']}
          icons={['line-md:sun-rising-filled-loop', 'iconoir:pc-check', 'line-md:moon-loop']}
        />
      </ButtonGroup>
      </>
    )
}