import { ScrollViewStyleReset, useServerDocumentContext } from 'expo-router/html';
import type { ReactNode } from 'react';

export default function Root({ children }: { children: ReactNode }) {
  const { htmlAttributes, bodyAttributes, headNodes, bodyNodes } = useServerDocumentContext();
  return (
    <html lang="en" {...htmlAttributes}>
      <head>
        <meta charSet="utf-8" />
        <meta httpEquiv="X-UA-Compatible" content="IE=edge" />
        <meta name="viewport" content="width=device-width, initial-scale=1, shrink-to-fit=no" />
        <ScrollViewStyleReset />
        <style dangerouslySetInnerHTML={{ __html: mobilePreviewStyles }} />
        {headNodes}
      </head>
      <body {...bodyAttributes}>
        {children}
        {bodyNodes}
      </body>
    </html>
  );
}

const mobilePreviewStyles = `
html, body, #root {
  width: 100%;
  min-height: 100%;
  margin: 0;
  background: #F1EFF8;
}
body {
  display: flex;
  justify-content: center;
}
#root {
  max-width: 430px;
  min-height: 100vh;
  background: #F7F5FF;
  box-shadow: 0 0 36px rgba(16, 27, 72, 0.14);
}
@media (max-width: 430px) {
  #root { max-width: 100%; box-shadow: none; }
}
`;
