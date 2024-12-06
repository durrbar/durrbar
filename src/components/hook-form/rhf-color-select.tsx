import type { CountrySelectProps } from 'src/components/country-select';

import { Controller, useFormContext } from 'react-hook-form';

import { ColorSelect } from 'src/components/color-select';

// ----------------------------------------------------------------------

export function RHFColorSelect({
    name,
    helperText,
    ...other
}: CountrySelectProps & {
    name: string;
}) {
    const { control, setValue } = useFormContext();

    return (
        <Controller
            name={name}
            control={control}
            render={({ field, fieldState: { error } }) => (
                <ColorSelect
                    id={`rhf-color-select-${name}`}
                    value={field.value}
                    onChange={(event, newValue) => setValue(name, newValue, { shouldValidate: true })}
                    error={!!error}
                    helperText={error?.message ?? helperText}
                    {...other}
                />
            )}
        />
    );
}
