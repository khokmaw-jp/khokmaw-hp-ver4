import { defineConfig } from "vite";

export default defineConfig({
  // サブディレクトリ配下へ公開してもCSS・画像・JSを正しく読み込む
  base: "./",
});
