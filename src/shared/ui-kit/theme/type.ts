import type {Theme as MuiTheme, ThemeOptions as MuiThemeOptions} from '@mui/material/styles';

import type {PaletteOptions, Palette} from './palette/type.js';
import type {CustomComponentOptions, CustomComponent} from './custom-component/type.js';

export interface ThemeOptions extends MuiThemeOptions {
  palette?: PaletteOptions;
  customComponent?: CustomComponentOptions;
}

export interface Theme extends MuiTheme {
  palette: Palette;
  customComponent: CustomComponent;
}
