export const tokens = {
    colors: {
        background: '#fcfcfc',
        foreground: '#333',
        accent: '#f55733',
        muted: '#757575',
        mutedLight: '#cfcfcf',
        mutedBg: '#f2f2f2',
        green: '#15bf5f',
        yellow: '#f5c433',
        white: '#fff',
        dark: '#333',
    },
    fonts: {
        body: '"Inter", "Geist", system-ui, sans-serif',
        display: '"Archivo", "Inter", sans-serif',
    },
} as const;

export const sectionIds = {
    team: 'team',
    services: 'services',
    projects: 'projects',
    pricing: 'pricing',
    contact: 'contact',
    faq: 'faq',
    insights: 'insights',
} as const;
