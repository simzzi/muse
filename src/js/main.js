/* main.js */

import router from './router.js';
import * as bottomNav from './components/bottomNav.js';

function init() {
  bottomNav.init(router);
  router.init();
}

init();
