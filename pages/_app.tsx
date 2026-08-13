import '../styles/globals.css'
import type { AppProps } from 'next/app'
import Script from 'next/script'
import { useCallback, useState } from 'react'

// Declare the custom element for TypeScript
declare global {
  namespace JSX {
    interface IntrinsicElements {
      'zapier-interfaces-chatbot-embed': {
        'is-popup'?: string | boolean;
        'chatbot-id'?: string;
      };
    }
  }
}

const ZAPIER_INTERFACES_SCRIPT =
  'https://interfaces.zapier.com/assets/web-components/zapier-interfaces/zapier-interfaces.esm.js'

export default function App({ Component, pageProps }: AppProps) {
  const [zapierInterfacesReady, setZapierInterfacesReady] = useState(false)
  const handleZapierScriptLoad = useCallback(() => {
    setZapierInterfacesReady(true)
  }, [])

  return (
    <>
      <Component {...pageProps} />
      <Script
        src={ZAPIER_INTERFACES_SCRIPT}
        strategy="afterInteractive"
        type="module"
        onLoad={handleZapierScriptLoad}
      />
      {zapierInterfacesReady ? (
        <zapier-interfaces-chatbot-embed
          is-popup="true"
          chatbot-id="cmdhsr4vz001i9k3suj9r5c28"
        />
      ) : null}
    </>
  )
} 