# 好友记项目迁移任务清单

## 数据库迁移
- [x] 迁移完整的schema.ts（包含所有表定义）
- [x] 配置TiDB Cloud数据库连接（DATABASE_URL）
- [ ] 执行数据库迁移（pnpm db:push）

## 服务端代码迁移
- [x] 迁移自定义认证系统（用户名密码登录）
- [x] 迁移所有tRPC路由（routers.ts）
- [x] 迁移数据库操作函数（db.ts及相关db-*.ts文件）
- [x] 迁移认证逻辑（server/auth.ts）
- [x] 迁移存储配置（server/storage.ts）
- [x] 迁移shared目录（类型定义、常量、功能树）

## 前端代码迁移
- [x] 迁移App.tsx（路由配置）
- [x] 迁移所有页面组件（pages目录）
- [x] 迁移所有自定义组件（components目录）
- [x] 迁移hooks（useFamilyFeatures等）
- [x] 迁移样式文件（index.css）
- [x] 迁移静态资源（public目录）

## 功能模块验证
- [ ] 游戏模块：记忆游戏、数学游戏、识字游戏、反义词游戏等
- [ ] 健康模块：刷牙游戏、锻炼计数等
- [ ] 知识模块：知识分类、内容展示
- [ ] 逻辑模块：（标记为红色，待开发）
- [ ] 社交模块：人脉管理（好友记）、标签系统、活跃统计
- [ ] 家长中心：宝宝管理、权限设置、奖励配置

## 核心功能验证
- [ ] 三级权限体系（超级管理员、家长、宝宝）
- [ ] 用户名密码登录（hyy329、jiang等账户）
- [ ] 人脉管理系统（自定义标签、活跃统计、拖拽布局）
- [ ] 识字游戏系统（翻牌记字、字库管理、学习进度）
- [ ] 星星奖励系统（积分累积、星星商城、宝宝对比）
- [ ] 家庭字库管理
- [ ] 游戏记录和统计

## 配置和部署
- [x] 配置环境变量（DATABASE_URL、JWT_SECRET等）
- [x] 测试开发服务器运行
- [x] 修复所有运行时错误
- [x] 创建首个checkpoint
- [ ] 配置runyi.org域名绑定
- [ ] 测试发布功能

## 数据完整性验证
- [ ] 验证现有用户账户可以登录
- [ ] 验证宝宝积分数据保留
- [ ] 验证人脉数据完整
- [ ] 验证字库数据完整
- [ ] 验证游戏记录保留

## 紧急修复
- [x] 修复login_attempts表缺失导致的登录错误
- [x] 检查数据库中是否存在jiang和hyy329用户
- [x] 确认数据库schema：使用openId字段而非username
- [x] 修改代码以适配现有数据库结构
- [x] 添加缺失的数据库字段（username, passwordHash等）
- [x] 导入78个用户数据
- [x] 创建login_attempts表
- [x] 修正hyy329和jiang的角色（admin和user）
- [x] 修改数据库schema支持原系统角色（super_admin, parent, baby）
- [x] 更新hyy329为super_admin，jiang为parent
- [x] 测试jiang账户登录
- [x] 测试hyy329账户登录

## 数据完整性问题
- [x] 导入62个表结构（从 SQL文件）
- [x] 创建users和login_attempts表
- [x] 导入77个用户数据
- [x] 更新DATABASE_URL连接到正确的数据库
- [ ] 修正jiang用户的姓名（应该是“胡永煤”而不是“jiang”）
- [ ] 验证好友记功能数据完整性
