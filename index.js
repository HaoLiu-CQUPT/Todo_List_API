const Koa = require('koa');
const Router = require('koa-router');
const bodyParser = require('koa-bodyparser');
const { readTodos, writeTodos } = require('./utils/fileStorage');

const app = new Koa();
const router = new Router();

// 使用 bodyParser 中间件解析 JSON 请求体
app.use(bodyParser());

// 根路径 - 显示 API 信息
router.get('/', async (ctx) => {
  ctx.body = {
    message: 'Todo List API 服务',
    version: '1.0.0',
    endpoints: {
      'GET /api/todos': '获取所有 Todo 任务',
      'POST /api/todos': '创建新的 Todo 任务',
      'POST /api/todos/:id': '更新 Todo 任务',
      'GET /api/todos/:id': '删除 Todo 任务'
    },
    example: {
      '获取所有任务': 'GET http://localhost:3000/api/todos',
      '创建任务': 'POST http://localhost:3000/api/todos',
      '更新任务': 'POST http://localhost:3000/api/todos/:id',
      '删除任务': 'GET http://localhost:3000/api/todos/:id'
    }
  };
  ctx.status = 200;
});

// 获取所有 Todo 任务
router.get('/api/todos', async (ctx) => {
  try {
    const todos = await readTodos();
    ctx.body = todos;
    ctx.status = 200;
  } catch (error) {
    ctx.status = 500;
    ctx.body = { error: '读取数据失败' };
  }
});

// 创建新的 Todo 任务
router.post('/api/todos', async (ctx) => {
  try {
    const { title, completed = false } = ctx.request.body;
    
    // 验证必填字段
    if (!title || typeof title !== 'string') {
      ctx.status = 400;
      ctx.body = { error: 'title 字段是必填的，且必须是字符串' };
      return;
    }

    const todos = await readTodos();
    const newTodo = {
      id: Date.now().toString(), // 使用时间戳作为 ID
      title: title.trim(),
      completed: Boolean(completed),
      createdAt: new Date().toISOString()
    };

    todos.push(newTodo);
    await writeTodos(todos);

    ctx.status = 201;
    ctx.body = newTodo;
  } catch (error) {
    ctx.status = 500;
    ctx.body = { error: '创建任务失败' };
  }
});

// 根据 ID 更新 Todo 任务
router.post('/api/todos/:id', async (ctx) => {
  try {
    const { id } = ctx.params;
    const { title, completed } = ctx.request.body;

    const todos = await readTodos();
    const todoIndex = todos.findIndex(todo => todo.id === id);

    if (todoIndex === -1) {
      ctx.status = 404;
      ctx.body = { error: '未找到指定的任务' };
      return;
    }

    // 更新字段
    if (title !== undefined) {
      if (typeof title !== 'string') {
        ctx.status = 400;
        ctx.body = { error: 'title 必须是字符串' };
        return;
      }
      todos[todoIndex].title = title.trim();
    }

    if (completed !== undefined) {
      todos[todoIndex].completed = Boolean(completed);
    }

    await writeTodos(todos);

    ctx.status = 200;
    ctx.body = todos[todoIndex];
  } catch (error) {
    ctx.status = 500;
    ctx.body = { error: '更新任务失败' };
  }
});

// 根据 ID 删除 Todo 任务
router.get('/api/todos/:id', async (ctx) => {
  try {
    const { id } = ctx.params;
    const todos = await readTodos();
    const todoIndex = todos.findIndex(todo => todo.id === id);

    if (todoIndex === -1) {
      ctx.status = 404;
      ctx.body = { error: '未找到指定的任务' };
      return;
    }

    todos.splice(todoIndex, 1);
    await writeTodos(todos);

    ctx.status = 204;
    ctx.body = null;
  } catch (error) {
    ctx.status = 500;
    ctx.body = { error: '删除任务失败' };
  }
});

// 使用路由中间件
app.use(router.routes());
app.use(router.allowedMethods());

// 启动服务器
const PORT = process.env.PORT || 3000;
const server = app.listen(PORT, () => {
  console.log(`服务器运行在 http://localhost:${PORT}`);
});

// 处理端口占用错误
server.on('error', (err) => {
  if (err.code === 'EADDRINUSE') {
    console.error(`\n错误：端口 ${PORT} 已被占用！`);
    console.log(`\n解决方案：`);
    console.log(`1. 查找占用端口的进程：netstat -ano | findstr :${PORT}`);
    console.log(`2. 结束进程（将 PID 替换为实际进程ID）：taskkill /PID <PID> /F`);
    console.log(`3. 或使用其他端口：set PORT=3001 && npm start\n`);
    process.exit(1);
  } else {
    console.error('服务器启动失败：', err);
    process.exit(1);
  }
});

