import { createTheme, type PaletteMode } from "@mui/material/styles";

const sharedTheme = {
  direction: "rtl" as const,
  typography: {
    fontFamily: 'Vazirmatn Variable, Vazirmatn, "Segoe UI", sans-serif',
    button: {
      fontWeight: 650,
      textTransform: "none" as const,
    },
  },
  shape: {
    borderRadius: 10,
  },
  spacing: 8,
  components: {
    MuiButtonBase: {
      defaultProps: {
        disableRipple: false,
      },
      styleOverrides: {
        root: {
          "&:focus-visible": {
            outline: "3px solid rgba(4, 111, 128, 0.28)",
            outlineOffset: 2,
          },
        },
      },
    },
    MuiButton: {
      defaultProps: {
        disableElevation: true,
      },
      styleOverrides: {
        root: {
          minHeight: 40,
          borderRadius: 9,
        },
      },
    },
    MuiIconButton: {
      styleOverrides: {
        root: {
          minWidth: 40,
          minHeight: 40,
        },
      },
    },
    MuiDialog: {
      styleOverrides: {
        paper: {
          borderRadius: 16,
        },
      },
    },
    MuiTextField: {
      defaultProps: {
        size: "small" as const,
      },
    },
    MuiTooltip: {
      defaultProps: {
        arrow: true,
        enterDelay: 450,
      },
    },
  },
};

export const createAppTheme = (mode: PaletteMode) =>
  createTheme({
    ...sharedTheme,
    palette: {
      mode,
      primary: {
        main: "#046F80",
        dark: "#035866",
        light: "#3B93A1",
        contrastText: "#FFFFFF",
      },
      secondary: {
        main: "#2D7F87",
      },
      success: {
        main: "#2E9B3E",
      },
      warning: {
        main: "#B77900",
      },
      error: {
        main: "#D92D46",
      },
      background: {
        default: mode === "light" ? "#F4F8FA" : "#101A1D",
        paper: mode === "light" ? "#FFFFFF" : "#172327",
      },
      text: {
        primary: mode === "light" ? "#1F2937" : "#EFF7F8",
        secondary: mode === "light" ? "#667085" : "#AFC2C7",
      },
      divider: mode === "light" ? "#DCE7EB" : "#304247",
    },
    components: {
      ...sharedTheme.components,
      MuiCssBaseline: {
        styleOverrides: {
          body: {
            backgroundColor: mode === "light" ? "#F4F8FA" : "#101A1D",
          },
          "::selection": {
            backgroundColor: "rgba(4, 111, 128, 0.2)",
          },
        },
      },
      MuiPaper: {
        styleOverrides: {
          root: {
            backgroundImage: "none",
          },
        },
      },
      MuiTableCell: {
        styleOverrides: {
          head: {
            fontWeight: 750,
            whiteSpace: "nowrap",
          },
          root: {
            borderColor: mode === "light" ? "#E5EDF0" : "#304247",
          },
        },
      },
    },
  });
