const config = require("config");
const app = require("./server/server");
const debugFn = require("debug");

let appPort = 3000;

if (config.has("App.config.port")) {
  appPort = config.get("App.config.port");
}

app.listen(appPort, () => {
  debugFn(`server started on port ${appPort} (${process.env.NODE_ENV})`);
});

module.exports = app ;
