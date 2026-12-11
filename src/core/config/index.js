let env = process.env;

export const GOOGLE = {
    recaptcha: {
        status: 'de-active',
        key: import.meta.env.VITE_RECAPTCHA_KEY
    }
}

export const link = {
    apiService: {
        main: env.REACT_APP_APISERVICE_MAIN
    },
    siteUrl: env.REACT_APP_siteUrl,
    adminUrl: env.REACT_APP_adminUrl
}
