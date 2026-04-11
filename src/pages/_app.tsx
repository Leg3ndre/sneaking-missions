import type { AppProps } from "next/app";
import Head from "next/head";
import "@/styles/globals.css";

const App = ({ Component, pageProps }: AppProps) => {
  return (
    <>
      <Head>
        <title>Mr.K Sneaking Messions</title>
        <link rel="icon" href="./favicon.ico" />
      </Head>
      <Component {...pageProps} />
    </>
  );
};

export default App;
