import { colors } from 'src/assets/data';

// ----------------------------------------------------------------------

export function getColor(inputValue: string) {
  const option = colors.filter(
    (color) => color.label === inputValue || color.code === inputValue
  )[0];

  return { code: option?.code, label: option?.label };
}

// ----------------------------------------------------------------------

export function displayValueByColorCode(inputValue: string) {
  const option = colors.filter((color) => color.code === inputValue)[0];

  return option.label;
}
