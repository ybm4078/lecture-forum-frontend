import type { DefaultTheme } from "styled-components";
import lightImg from "./img/light-img1.png";
import darkImg from "./img/dark-img1.png";

export const lightTheme: DefaultTheme = {
    color: {
        background: {
            default: "#F3F4F6",
            paper: "#FFFFFF",
            img:`url(${lightImg})`
        },
        text: {
            default: "#1F2937",
            disabled: "#9CA3AF",
        },
        divider: "#E5E7EB",
        primary: "#2563EB",
        secondary: "#4B5563",
        success: "#10B981",
        error: "#EF4444",
        warning: "#F59E0B",
        info: "#3B82F6",
    },
};

export const darkTheme: DefaultTheme = {
    color: {
        background: {
            default: "#111827",
            paper: "#1F2937",
            img: `url(${darkImg})`,
        },
        text: {
            default: "#F9FAFB",
            disabled: "#6B7280",
        },
        divider: "#374151",
        primary: "#3B82F6",
        secondary: "#9CA3AF",
        success: "#34D399",
        error: "#F87171",
        warning: "#FBBF24",
        info: "#60A5FA",
    },
};
