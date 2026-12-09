# YU. — Personal Portfolio

Vite 静态个人主页。

```bash
npm install
npm run dev      # 开发
npm run build    # 产出 dist/
npm run preview  # 预览构建结果
```

**更新项目列表**：编辑 `src/data/projects.js`，保存后重新 `build` 并部署。

**部署**：将 `dist/` 上传到任意静态托管（GitHub Pages、Vercel、Cloudflare Pages 等）。`vite.config.js` 中 `base: './'` 适合相对路径；若使用 GitHub 项目页，改为 `base: '/仓库名/'` 后再构建。