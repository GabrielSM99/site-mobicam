const getAppParams = () => {
  return {
    
    appId: import.meta.env.VITE_APP_ID || 'local-dev',
    appBaseUrl: import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000',
    functionsVersion: import.meta.env.VITE_FUNCTIONS_VERSION || 'v1',
   
    token: null,
    fromUrl: typeof window !== 'undefined' ? window.location.href : '',
  }
}

export const appParams = {
  ...getAppParams()
}