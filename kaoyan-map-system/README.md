# 考研高校地图系统

一个基于 Vue3 + Leaflet + ECharts 的考研高校可视化系统。

## ✨ 功能特性

### 1. 🗺️ 地图展示
- 使用 Leaflet 展示中国地图
- 标记了 15 所主要考研高校的位置
- 支持地图缩放、平移等交互操作

### 2. 📍 高校信息展示
- 点击地图上的标记点查看高校详细信息
- 显示学校名称、位置、学校层次（985/211/双一流）
- 展示该学校的考研科目

### 3. 🔍 科目筛选
- 支持按考研科目筛选高校
- 实时统计筛选结果
- 动态更新地图标记和图表

### 4. 📊 数据可视化
- 使用 ECharts 展示高校地区分布
- 柱状图直观显示各省份高校数量
- 图表随筛选条件动态更新

### 5. 🎨 UI 设计
- 渐变色主题设计
- 响应式布局
- 流畅的动画效果

## 🚀 技术栈

- **Vue 3.4** - 渐进式 JavaScript 框架
- **TypeScript** - 类型安全的 JavaScript 超集
- **Leaflet 1.9.4** - 开源地图库
- **ECharts 5.4.3** - 数据可视化库
- **Pinia** - Vue 官方状态管理
- **Vue Router 4.2** - 路由管理
- **Vite 5.0** - 下一代前端构建工具

## 📦 安装和运行

### 安装依赖
```bash
npm install
```

### 开发模式
```bash
npm run dev
```

### 构建生产版本
```bash
npm run build
```

### 预览生产版本
```bash
npm run preview
```

## 📁 项目结构

```
kaoyan-map-system/
├── src/
│   ├── components/          # 可复用组件
│   │   ├── UniversityMap.vue      # 地图组件
│   │   ├── SubjectFilter.vue      # 科目筛选组件
│   │   └── UniversityChart.vue    # 图表组件
│   ├── data/                # 数据文件
│   │   └── universities.ts        # 高校数据
│   ├── stores/              # Pinia 状态管理
│   │   └── university.ts          # 高校状态管理
│   ├── views/               # 页面视图
│   │   └── HomeView.vue           # 主页
│   ├── router/              # 路由配置
│   │   └── index.ts
│   ├── App.vue              # 根组件
│   └── main.ts              # 入口文件
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## 🎯 使用说明

1. **浏览地图**: 在地图上查看各高校的分布情况
2. **查看详情**: 点击地图上的标记点，右侧会弹出该校的详细信息
3. **筛选科目**: 在左侧选择特定科目，地图和图表会实时更新
4. **查看统计**: 在左侧下方查看高校地区分布柱状图

## 📝 数据说明

目前包含 15 所高校的数据，每所高校包含以下信息：
- 学校名称
- 经纬度坐标
- 所在地区
- 学校层次（985/211/双一流）
- 考研科目列表

## 🔧 自定义扩展

### 添加更多高校
编辑 `src/data/universities.ts` 文件，按照现有格式添加新的高校数据。

### 修改配色方案
在各组件的 `<style>` 部分修改颜色变量。

### 添加新的筛选维度
在 `university.ts` store 中添加新的筛选逻辑。

## 📄 License

MIT

## 👨‍💻 Author

考研高校地图系统

---

祝你考研顺利！🎓✨
