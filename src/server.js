const app = require('./app');
require('dotenv').config();

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`🚀 Server is running on http://localhost:${PORT}`);
  console.log(`📚 ${process.env.APP_NAME} is ready!`);
  console.log(`🌍 Environment: ${process.env.NODE_ENV}`);
});