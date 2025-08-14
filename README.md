# 二月小卖部 - 商品展示系统

一个简洁美观的商品展示网页，专为小店铺设计，支持灵活的商品管理和展示。

## ✨ 功能特点

### 🛍️ 客户展示页面
- **响应式布局**: 自适应各种屏幕尺寸
- **商品展示**: 清晰展示商品名称、价格、库存
- **已售罄标识**: 库存为0的商品自动显示灰色效果和已售罄图标
- **简洁界面**: 专注于商品展示，无干扰元素

### 🔧 管理后台页面
- **商品管理**: 添加、编辑、删除商品
- **库存控制**: 实时更新商品库存
- **布局设置**: 可选择每行显示2-5个商品
- **图片支持**: 支持在线图片链接
- **数据持久化**: 自动保存所有更改

## 🚀 快速开始

### 在线体验
- **客户页面**: [访问展示页面](https://your-username.github.io/your-repo-name/)
- **管理后台**: [访问管理页面](https://your-username.github.io/your-repo-name/admin.html)

### 本地运行
1. 克隆项目
```bash
git clone https://github.com/your-username/your-repo-name.git
cd your-repo-name
```

2. 启动本地服务器
```bash
# 使用Python
python3 -m http.server 8080

# 或使用Node.js
npx serve .

# 或使用PHP
php -S localhost:8080
```

3. 访问页面
- 客户页面: `http://localhost:8080`
- 管理页面: `http://localhost:8080/admin.html`

## 📁 项目结构

```
二月小卖部/
├── index.html          # 客户展示页面
├── admin.html          # 管理后台页面
├── style.css           # 样式文件
├── viewer.js           # 展示页面脚本
├── admin.js            # 管理页面脚本
├── data.json           # 商品数据文件
├── avatar.jpg          # 店主头像
├── soldout.png         # 已售罄标识图片
└── README.md           # 项目说明
```

## 🎨 自定义配置

### 修改店铺信息
1. 替换 `avatar.jpg` 为你的店铺头像
2. 在 `index.html` 和 `admin.html` 中修改店铺名称
3. 替换 `soldout.png` 为自定义的已售罄标识

### 添加商品
1. 访问管理页面 `/admin.html`
2. 点击"添加商品"按钮
3. 填写商品信息（支持在线图片链接）
4. 设置库存数量（0表示已售罄）

### 调整布局
1. 在管理页面选择每行显示的商品数量（2-5个）
2. 点击"保存布局"按钮
3. 设置会同时应用到客户页面

## 📊 数据存储

- **主要数据**: 存储在 `data.json` 文件中
- **备用存储**: 浏览器 localStorage（当JSON文件无法访问时）
- **布局设置**: 保存在 localStorage 中

### 数据格式
```json
{
  "recipes": [
    {
      "id": 1,
      "name": "商品名称",
      "price": 28.00,
      "stock": 15,
      "image": "https://example.com/image.jpg"
    }
  ],
  "layout": {
    "columns": 3
  }
}
```

## 🌐 部署到托管平台

### GitHub Pages
1. 将代码推送到GitHub仓库
2. 在仓库设置中启用GitHub Pages
3. 选择主分支作为源
4. 几分钟后即可访问

### Netlify
1. 连接GitHub仓库
2. 自动部署设置
3. 获得自定义域名

### Vercel
1. 导入GitHub项目
2. 自动部署和预览
3. 全球CDN加速

## 🎯 使用场景

- **小餐厅菜单**: 展示菜品和价格
- **小商店商品**: 展示商品库存状态
- **手工艺品店**: 展示作品和库存
- **烘焙店**: 展示当日可售商品
- **农产品销售**: 展示时令商品

## 🔧 技术栈

- **前端**: HTML5, CSS3, JavaScript (ES6+)
- **样式**: 纯CSS，响应式设计
- **数据**: JSON文件 + localStorage
- **部署**: 静态网站托管

## 📝 更新日志

### v1.0.0 (2024-08-13)
- ✅ 初始版本发布
- ✅ 基础商品展示功能
- ✅ 管理后台功能
- ✅ 响应式设计
- ✅ 已售罄状态显示
- ✅ 数据持久化

## 🤝 贡献

欢迎提交Issue和Pull Request来改善这个项目！

## 📄 许可证

MIT License - 详见 [LICENSE](LICENSE) 文件

## 💡 支持

如果这个项目对你有帮助，请给它一个⭐️！

---

**二月小卖部** - 让小店铺也能拥有专业的商品展示系统 🛍️# FebTuckShop
