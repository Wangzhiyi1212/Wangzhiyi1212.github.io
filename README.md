# Zhiyi Wang Academic Homepage

这是一个极简、单栏的学术个人主页，版式特点为：白色背景、Georgia 衬线字体、右侧头像、紧凑的 News 表格，以及适合论文展示的图文条目。没有渐变背景、大型卡片、滚动动画或复杂导航。

## 1. 部署前必须修改

打开 `profile-data.js`，至少修改：

```js
name: "你的正式英文姓名",
chineseName: "你的中文姓名（不需要可留空）",
affiliation: "你的学校或研究机构英文名称",
department: "你的院系或实验室英文名称",
email: "你的 OpenReview 注册邮箱",
```

OpenReview 要求外部页面能显示你的姓名和邮箱，因此不要保留示例邮箱。

## 2. 修改个人简介

在 `profile-data.js` 的 `bio` 数组中修改段落：

```js
bio: [
  "第一段简介。",
  "第二段简介。"
],
```

主页会自动将每一项渲染为一个段落。

## 3. 替换头像

推荐准备一张正式头像：

- 竖版比例约 `4:5`；
- JPG 或 WebP；
- 建议宽度 600–1000 像素；
- 文件名可设为 `assets/profile.jpg`。

然后修改：

```js
photo: "assets/profile.jpg",
```

不替换也可以，页面会显示灰色占位图。

## 4. 添加论文

将论文图片放进 `assets/publications/`，然后在 `publications` 数组中添加：

```js
{
  title: "Paper title",
  authors: "Zhiyi Wang, Coauthor Name",
  venue: "Conference or Journal, 2027",
  description: "One concise sentence describing the contribution.",
  image: "assets/publications/paper-name.jpg",
  links: [
    { label: "Paper", url: "https://..." },
    { label: "Code", url: "https://..." },
    { label: "Project", url: "https://..." }
  ]
}
```

没有论文时，页面会如实显示 `No publications are listed yet`，不会虚构成果。

## 5. 添加教育、经历与奖项

教育与经历使用相同格式：

```js
education: [
  {
    date: "[2024 - now]",
    text: "M.Sc. in ..., University ..."
  }
],
```

奖项直接填写字符串：

```js
awards: [
  "Award name, 2026"
],
```

数组为空时，对应栏目会自动隐藏。

## 6. GitHub Pages 部署

1. 创建公开仓库 `Wangzhiyi1212.github.io`。
2. 将本文件夹内的所有文件上传到仓库根目录。
3. 进入 `Settings → Pages`。
4. 选择 `Deploy from a branch`、`main`、`/ (root)`。
5. 发布地址为 `https://wangzhiyi1212.github.io/`。

然后把该地址填写到 OpenReview 的 `Homepage URL`。

## 文件结构

```text
.
├── index.html
├── profile-data.js       # 主要内容在这里修改
├── script.js
├── styles.css
├── 404.html
├── robots.txt
├── sitemap.xml
├── .nojekyll
└── assets/
    ├── favicon.svg
    ├── profile-placeholder.svg
    └── publications/     # 可自行创建并放论文预览图
```
