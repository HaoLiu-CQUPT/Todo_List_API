const fs = require('fs').promises;
const path = require('path');

const TODOS_FILE = path.join(__dirname, '..', 'todos.json');

/**
 * 读取 todos.json 文件
 * @returns {Promise<Array>} Todo 任务数组
 */
async function readTodos() {
  try {
    const data = await fs.readFile(TODOS_FILE, 'utf-8');
    return JSON.parse(data);
  } catch (error) {
    // 如果文件不存在，返回空数组
    if (error.code === 'ENOENT') {
      return [];
    }
    throw error;
  }
}

/**
 * 写入 todos.json 文件
 * @param {Array} todos - Todo 任务数组
 * @returns {Promise<void>}
 */
async function writeTodos(todos) {
  try {
    await fs.writeFile(TODOS_FILE, JSON.stringify(todos, null, 2), 'utf-8');
  } catch (error) {
    throw error;
  }
}

module.exports = {
  readTodos,
  writeTodos
};

