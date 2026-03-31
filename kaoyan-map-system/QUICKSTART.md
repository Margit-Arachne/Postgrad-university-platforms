# 🚀 快速启动指南

## 📋 选择适合你的启动方式

### 🎯 方式一：简易版（5 秒启动，无需安装）

**适合人群**: 
- 没有 Node.js 环境
- 想快速查看效果
- 只是演示使用

**启动步骤**:
1. 找到项目文件夹中的 `simple-version.html`
2. 双击文件，用浏览器打开
3. ✅ 完成！开始使用

**功能**: 包含所有 6 个核心功能

---

### 🔥 方式二：完整版（需要 Node.js）

**适合人群**: 
- 开发者
- 想要完整功能体验
- 需要热更新和开发工具

**前置要求**: 
- Node.js 16+ (下载地址：https://nodejs.org/)

**启动步骤**:

#### 步骤 1: 验证 Node.js 安装
打开 PowerShell 或 CMD，输入：
```bash
node -v
```
如果显示版本号（如 v18.x.x），说明已安装，继续下一步。
如果报错，请先安装 Node.js。

#### 步骤 2: 安装依赖
在项目目录打开命令行：
```bash
cd "e:\Study\high school\kaoyan-map-system"
npm install
```
等待安装完成（约 1-2 分钟）

#### 步骤 3: 启动开发服务器
```bash
npm run dev
```

#### 步骤 4: 访问应用
浏览器自动打开或手动访问：
```
http://localhost:3000/
```

---

## 🎨 两种版本对比

| 特性 | 简易版 | 完整版 |
|------|--------|--------|
| 启动速度 | ⚡ 5 秒 | 🐢 2-3 分钟（含安装） |
| 需要安装 | ❌ 不需要 | ✅ 需要 Node.js |
| 热更新 | ❌ 无 | ✅ 实时生效 |
| TypeScript | ❌ 无 | ✅ 类型检查 |
| 生产构建 | ❌ 无 | ✅ 优化打包 |
| 文件结构 | 单文件 | 完整项目结构 |
| 适用场景 | 快速演示 | 开发学习 |

---

## 💡 常见问题速查

### Q1: "npm 不是可识别的命令"
**解决**: 未安装 Node.js 或环境变量未配置
- 下载安装：https://nodejs.org/
- 重启命令行后重试

### Q2: 端口 3000 被占用
**解决**: 
```bash
# 方法 1: 指定其他端口
npm run dev -- --port 3001

# 方法 2: 修改 vite.config.ts 的 port 配置
```

### Q3: npm install 很慢
**解决**: 使用淘宝镜像
```bash
npm config set registry https://registry.npmmirror.com
npm install
```

### Q4: 地图不显示
**解决**: 
- 检查网络连接（需要加载 OpenStreetMap 资源）
- 检查浏览器控制台是否有错误
- 尝试刷新页面

### Q5: TypeScript 报错
**解决**: 
- 这是正常的类型检查警告
- 不影响运行
- VSCode 会在保存时自动修复

---

## 📱 使用指南

### 基础操作
1. **查看地图**: 拖动、缩放浏览全国高校
2. **查看详情**: 点击地图上的蓝色标记点
3. **筛选科目**: 点击左侧科目按钮
4. **查看统计**: 观察柱状图变化

### 进阶技巧
- 可以组合使用筛选和地图浏览
- 关闭弹窗后地图保持当前视角
- 筛选条件会同步更新图表和地图

---

## 🎯 推荐路线

**第一次使用**:
1. 先打开简易版了解功能（5 秒）
2. 觉得不错再安装完整版深入学习

**开发者**:
1. 直接使用完整版
2. 阅读源代码学习技术实现
3. 根据需要修改和扩展功能

**学生学习**:
1. 使用简易版快速体验
2. 作为 Vue3 + Leaflet 学习案例
3. 参考代码完成自己的项目

---

## 📚 学习资源

### 相关技术文档
- [Vue 3 官方文档](https://cn.vuejs.org/)
- [Leaflet 教程](https://leafletjs.com/)
- [ECharts 配置手册](https://echarts.apache.org/zh/index.html)
- [TypeScript 入门](https://www.typescriptlang.org/zh/docs/)

### 本项目代码结构
```
src/
├── data/universities.ts      # 数据层
├── stores/university.ts      # 状态管理
├── components/               # UI 组件
│   ├── UniversityMap.vue    # 地图
│   ├── SubjectFilter.vue    # 筛选
│   └── UniversityChart.vue  # 图表
└── views/HomeView.vue        # 主页面
```

---

## ✨ 下一步

启动成功后：
1. ✅ 浏览地图，熟悉所有功能
2. ✅ 尝试不同的筛选条件
3. ✅ 查看代码了解实现原理
4. ✅ 根据自己的需求修改扩展

---

**祝你使用愉快！有任何问题随时查看 INSTALL.md 详细指南** 🎓✨
