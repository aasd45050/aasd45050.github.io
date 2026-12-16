// This file was automatically generated from splashscreen.soy.
// Please don't edit this file by hand.

goog.provide('blk.ui.screens.splashscreen');

goog.require('soy');
goog.require('soydata');
goog.require('soy.StringBuilder');


/**
 * @param {Object.<string, *>=} opt_data
 * @param {soy.StringBuilder=} opt_sb
 * @return {string}
 * @notypecheck
 */
blk.ui.screens.splashscreen.content = function(opt_data, opt_sb) {
  var output = opt_sb || new soy.StringBuilder();
  output.append('<div class="', goog.getCssName('blkSplashScreen'), '"><div class="', goog.getCssName('blkSplashScreenInner'), '">Loading...</div></div>');
  return opt_sb ? '' : output.toString();
};
