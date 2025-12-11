# Todo List API 服务

一个基于 Koa 框架的持久化 Todo List API 服务，使用文件系统存储数据。

## 技术栈

- **Koa**: Web 框架
- **koa-router**: 路由处理
- **koa-bodyparser**: 请求体解析
- **fs**: 文件系统模块（数据持久化）

## 安装依赖

```bash
npm install
```

## 启动服务器

```bash
npm start
```

服务器默认运行在 `http://localhost:3000`

## API 端点

### 1. 获取所有 Todo 任务

**GET** `/api/todos`

**响应示例：**
```json
[
  {
    "id": "1234567890",
    "title": "完成作业",
    "completed": false,
    "createdAt": "2024-01-01T00:00:00.000Z"
  }
]
```

### 2. 创建新的 Todo 任务

**POST** `/api/todos`

**请求体：**
```json
{
  "title": "学习 Koa 框架",
  "completed": false
}
```

**参数说明：**
- `title` (必填): 任务标题，字符串类型
- `completed` (可选): 是否完成，布尔类型，默认为 `false`

**响应示例：** (状态码 201)
```json
{
  "id": "1234567890",
  "title": "学习 Koa 框架",
  "completed": false,
  "createdAt": "2024-01-01T00:00:00.000Z"
}
```

### 3. 更新 Todo 任务

**POST** `/api/todos/:id`

**URL 参数：**
- `id`: 任务的唯一标识

**请求体：**
```json
{
  "title": "更新后的标题",
  "completed": true
}
```

**参数说明：**
- `title` (可选): 任务标题
- `completed` (可选): 是否完成

**响应示例：** (状态码 200)
```json
{
  "id": "1234567890",
  "title": "更新后的标题",
  "completed": true,
  "createdAt": "2024-01-01T00:00:00.000Z"
}
```

**错误响应：** (状态码 404)
```json
{
  "error": "未找到指定的任务"
}
```

### 4. 删除 Todo 任务

**GET** `/api/todos/:id`

**URL 参数：**
- `id`: 任务的唯一标识

**响应：**
- 成功：状态码 204 No Content
- 失败：状态码 404 Not Found

## 数据存储

所有 Todo 数据保存在项目根目录下的 `todos.json` 文件中。服务器重启后数据不会丢失。

## 项目结构

```
Todo_List_API/
├── index.js              # 主服务器文件
├── utils/
│   └── fileStorage.js    # 数据持久化工具
├── todos.json            # 数据存储文件（自动生成）
├── package.json
└── README.md
```

