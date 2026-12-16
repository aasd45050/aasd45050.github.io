var global = this;
global.CLOSURE_NO_DEPS = true;
global.CLOSURE_BASE_PATH = 'js/goog/';
global.importScripts('js/goog/bootstrap/webworkers.js');
global.importScripts('js/goog/base.js');
global.importScripts('js/deps.js');
global.gfdefines = { SERVER: true, NODE: false, BIN_PATH: './' };
goog.require('blk.server.start');
blk.server.start(goog.global.location.toString(), {});
