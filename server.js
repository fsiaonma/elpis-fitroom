if (!process.env.PORT) {
  process.env.PORT = '8032';
}

const { serverStart } = require('@fsiaonma/elpis');

serverStart({
  name: 'FitRoom · 2.5D 小屋爆改沙盘',
  homePage: '/view/fitroom',
});
