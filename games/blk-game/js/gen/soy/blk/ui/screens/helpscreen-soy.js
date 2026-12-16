// This file was automatically generated from helpscreen.soy.
// Please don't edit this file by hand.

goog.provide('blk.ui.screens.helpscreen');

goog.require('soy');
goog.require('soydata');
goog.require('soy.StringBuilder');
goog.require('blk.ui.popups');


/**
 * @param {Object.<string, *>=} opt_data
 * @param {soy.StringBuilder=} opt_sb
 * @return {string}
 * @notypecheck
 */
blk.ui.screens.helpscreen.content = function(opt_data, opt_sb) {
  var output = opt_sb || new soy.StringBuilder();
  /** @desc Help header. */
  var MSG_UNNAMED_476 = goog.getMsg('Help');
  var param280 = new soy.StringBuilder();
  blk.ui.popups.buttonClose({focusDefault: true}, param280);
  blk.ui.popups.simpleDialog(soy.$$augmentMap(opt_data, {header: MSG_UNNAMED_476, body: 'Conceptualized and coded by <a href="http://twitter.com/benvanik" target="_blank">@benvanik</a> as a 20% project at Google.<br/>Copyright Google, Inc 2012.<br/><br/><a href="http://benvanik.github.com/blk-game/" target="_blank">More information</a>, <a href="https://www.github.com/benvanik/blk-game" target="_blank">source code</a>.<br/><br/><span class="' + goog.getCssName('blkHelpTableHeader') + '">Controls:</span><table class="' + goog.getCssName('blkHelpTable') + '"><tr><td>Movement</td><td>WSAD</td></tr><tr><td>Place block</td><td>Left click</td></tr><tr><td>Remove block</td><td>Right-click, ctrl-click</td></tr><tr><td>Change block type</td><td>Number keys, mouse wheel</td></tr><tr><td>Chat</td><td>T</td></tr><tr><td>Start/stop music</td><td>M</td></tr><tr><td>Show player list</td><td>TAB</td></tr><tr><td>Toggle fullscreen</td><td>Alt-enter</td></tr><tr><td>Settings</td><td>O</td></tr><tr><td>Help</td><td>?</td></tr></table><br/>Use Chrome (or go fullscreen in Firefox) to get awesome FPS control goodness!', buttons: param280.toString()}), output);
  return opt_sb ? '' : output.toString();
};
