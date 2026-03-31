# 快速开始指南

## ⚠️ 环境要求

在运行本项目之前，请确保你的系统已安装以下软件：

### 1. Node.js (必需)
- **版本要求**: Node.js 16+ 
- **下载地址**: https://nodejs.org/zh-cn/
- **安装说明**: 
  1. 访问 Node.js 官网下载 Windows 版本
  2. 运行安装程序，按照提示完成安装
  3. 安装完成后，打开命令行输入 `node -v` 验证安装

### 2. npm (随 Node.js 自动安装)
- 用于管理项目依赖包
- 验证安装：`npm -v`

## 🚀 安装步骤

### 步骤 1: 安装 Node.js
如果尚未安装，请先安装 Node.js（见上方说明）

### 步骤 2: 安装项目依赖
打开命令行（PowerShell 或 CMD），进入项目目录：
```bash
cd "e:\Study\high school\kaoyan-map-system"
npm install
```

这将安装所有必需的依赖包，包括：
- Vue 3
- Leaflet
- ECharts
- Pinia
- Vue Router
- TypeScript
- Vite

### 步骤 3: 启动开发服务器
```bash
npm run dev
```

成功后会显示类似信息：
```
  VITE v5.0.0  ready in 1234 ms

  ➜  Local:   http://localhost:3000/
  ➜  Network: use --host to expose
```

### 步骤 4: 访问应用
打开浏览器，访问 http://localhost:3000/

## 🎯 功能说明

### 已完成的功能：

✅ **1. 地图初始化**
   - Vue3 + Leaflet 集成
   - 中国地图展示
   - 支持缩放和平移

✅ **2. 高校数据**
   - JSON 格式数据结构
   - 包含学校名称、经纬度、考研科目等信息
   - 15 所主要高校数据

✅ **3. 地图标记**
   - 所有高校位置标记
   - 清晰的可视化展示

✅ **4. 信息弹窗**
   - 点击 Marker 显示详细信息
   - 学校名称、位置、层次
   - 考研科目列表

✅ **5. 科目筛选**
   - 按科目筛选高校
   - 实时更新地图标记
   - 统计信息显示

✅ **6. 数据可视化**
   - ECharts 柱状图
   - 高校地区分布统计
   - 动态更新

## 📂 文件说明

```
src/
├── data/universities.ts      # 高校数据（可在此添加更多学校）
├── stores/university.ts      # 状态管理
├── components/
│   ├── UniversityMap.vue     # 地图组件
│   ├── SubjectFilter.vue     # 筛选组件
│   └── UniversityChart.vue   # 图表组件
├── views/HomeView.vue        # 主页面
└── main.ts                   # 入口文件
```

## 🔧 常见问题

### Q1: npm install 失败？
**解决方案**: 
- 检查网络连接
- 尝试使用淘宝镜像：`npm config set registry https://registry.npmmirror.com`
- 然后重新运行 `npm install`

### Q2: 端口 3000 被占用？
**解决方案**: 
- 修改 `vite.config.ts` 中的 `port` 配置
- 或使用 `npm run dev -- --port 3001` 指定其他端口

### Q3: TypeScript 报错？
**解决方案**: 
- 等待 VSCode 完成索引
- 重启 TypeScript 服务
- 这些是类型检查警告，不影响运行

## 🎨 自定义扩展

### 添加更多高校
编辑 `src/data/universities.ts`，添加新的大学数据：

```typescript
{
  id: 16,
  name: "你的大学",
  latitude: 纬度，
  longitude: 经度，
  location: "地址",
  level: "985/211/双一流",
  subjects: ["科目 1", "科目 2", ...]
}
```

### 修改样式
在各个组件的 `<style>` 标签中修改 CSS

## 📞 技术支持

如遇到问题，请检查：
1. Node.js 是否正确安装
2. 依赖是否完整安装（node_modules 文件夹是否存在）
3. 浏览器控制台是否有错误信息

---

祝你使用愉快！🎓
