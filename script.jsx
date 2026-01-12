import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "./card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./tabs";
import React from "react";
import { createRoot } from "react-dom/client";

import { useStorage } from "./use-storage";

export default function App() {
  const [currentTab, setCurrentTab] = useStorage("tab", "html");

  const handleTabChange = (value) => {
    setCurrentTab(value);
  };

  return (
    <div className="p-4">
      <Tabs
        className="w-full max-w-2xl mx-auto"
        onValueChange={handleTabChange}
        value={currentTab}
      >
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="html">HTML</TabsTrigger>
          <TabsTrigger value="css">CSS</TabsTrigger>
          <TabsTrigger value="js">JavaScript</TabsTrigger>
        </TabsList>
        <TabsContent value="html">
          <Card>
            <CardHeader>
              <CardTitle>HTML</CardTitle>
              <CardDescription>
                HTML（HyperText Markup
                Language）は、ウェブページとウェブアプリケーションを作成するための標準マークアップ言語です。
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-2">
              <p>
                HTMLは、ウェブページとそのコンテンツの構造を作成するために使用されます。これはプログラミング言語ではなく、マークアップ言語です。
              </p>
              <p>HTML構造の例：</p>
              <pre className="p-2 bg-gray-100 rounded-md dark:bg-gray-800">
                {`<!DOCTYPE html>
<html>
  <head>
    <title>Page Title</title>
  </head>
  <body>
    <h1>My First Heading</h1>
    <p>My first paragraph.</p>
  </body>
</html>`}
              </pre>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="css">
          <Card>
            <CardHeader>
              <CardTitle>CSS</CardTitle>
              <CardDescription>
                CSS（Cascading Style
                Sheets）は、HTMLで書かれたドキュメントの見た目とフォーマットを記述するためのスタイルシート言語です。
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-2">
              <p>
                CSSは、一度に複数のウェブページのスタイルとレイアウトを制御するために使用されます。
              </p>
              <p>CSSの例：</p>
              <pre className="p-2 bg-gray-100 rounded-md dark:bg-gray-800">
                {`body {
  background-color: lightblue;
}

h1 {
  color: white;
  text-align: center;
}

p {
  font-family: verdana;
  font-size: 20px;
}`}
              </pre>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="js">
          <Card>
            <CardHeader>
              <CardTitle>JavaScript</CardTitle>
              <CardDescription>
                JavaScriptは、ECMAScript仕様に準拠したインタプリタ型のプログラミング言語です。
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-2">
              <p>
                JavaScriptは、ウェブページをインタラクティブにするために使用されます。これはプログラミング言語です。
                最近では、サーバーサイドやデスクトップアプリケーションの開発にも使用されています。
              </p>
              <p>JavaScriptの例：</p>
              <pre className="p-2 bg-gray-100 rounded-md dark:bg-gray-800">
                {`function changeContent() {
  document.getElementById('demo').innerHTML = 'Hello JavaScript!';
}`}
              </pre>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

const root = createRoot(document.getElementById("root"));
root.render(<App />);
