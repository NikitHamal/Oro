import { createContext, useContext } from "react";

export type Theme = "dark" | "light";
export const ThemeCtx = createContext<Theme>("dark");
export const useTheme = () => useContext(ThemeCtx);
export const opposite = (t: Theme): Theme => (t === "dark" ? "light" : "dark");
