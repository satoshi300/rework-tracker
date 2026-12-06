import { Button,colorsTuple,createTheme,TextInput,virtualColor } from "@mantine/core";
import { generateColors } from '@mantine/colors-generator';

export const theme = createTheme({
  primaryColor: 'brand',
  primaryShade: { light: 6, dark: 7 },
  autoContrast: true,
  defaultRadius: 'md',
  fontFamily: 'Inter, system-ui, sans-serif',
  colors: {
    brand: generateColors('#0ea5e9'),
    accent: colorsTuple('#0ee9c5'),
    surface: virtualColor({ name: 'surface', light: 'gray', dark: 'dark' }),
  },
  components: {
    Button: Button.extend({
      defaultProps: { radius: 'xl' },
    }),
    TextInput: TextInput.extend({
      classNames: { label: 'form-label' },
    }),
  },
});