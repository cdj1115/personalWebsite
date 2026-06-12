export function notFound(req, res) {
  res.status(404).json({ message: '接口不存在' });
}

export function errorHandler(error, req, res, next) {
  const status = error.status || 500;
  const databaseMessages = {
    ER_ACCESS_DENIED_ERROR: '数据库账号或密码错误，请检查 server/.env 的 DB_USER 和 DB_PASSWORD',
    ER_BAD_DB_ERROR: '数据库不存在，请先导入 database/schema.sql',
    ECONNREFUSED: '无法连接 MySQL，请确认 MySQL 服务已启动',
  };
  const message = databaseMessages[error.code] || (status === 500 ? '服务器内部错误' : error.message);

  if (status === 500) {
    console.error(error);
  }

  res.status(status).json({ message });
}
