// This file was automatically generated from menubar.soy.
// Please don't edit this file by hand.

goog.provide('blk.ui.menubar');

goog.require('soy');
goog.require('soydata');
goog.require('soy.StringBuilder');


/**
 * @param {Object.<string, *>=} opt_data
 * @param {soy.StringBuilder=} opt_sb
 * @return {string}
 * @notypecheck
 */
blk.ui.menubar.bar = function(opt_data, opt_sb) {
  var output = opt_sb || new soy.StringBuilder();
  /** @desc Toggle full-screen mode. */
  var MSG_UNNAMED_448 = goog.getMsg('Fullscreen');
  /** @desc Settings dialog. */
  var MSG_UNNAMED_450 = goog.getMsg('Settings');
  /** @desc Help dialog. */
  var MSG_UNNAMED_452 = goog.getMsg('Help');
  output.append('<div class="', goog.getCssName('blkMenubar'), '">');
  blk.ui.menubar.button_({id: 'fullscreen', label: MSG_UNNAMED_448}, output);
  blk.ui.menubar.button_({id: 'settings', label: MSG_UNNAMED_450}, output);
  blk.ui.menubar.button_({id: 'help', label: MSG_UNNAMED_452}, output);
  output.append('</div>');
  return opt_sb ? '' : output.toString();
};


/**
 * @param {Object.<string, *>=} opt_data
 * @param {soy.StringBuilder=} opt_sb
 * @return {string}
 * @notypecheck
 */
blk.ui.menubar.button_ = function(opt_data, opt_sb) {
  var output = opt_sb || new soy.StringBuilder();
  output.append('<div class="', goog.getCssName('blkMenubarButton'), '" data-id="', soy.$$escapeHtml(opt_data.id), '"><a class="', goog.getCssName('blkMenubarButtonLabel'), '">', soy.$$escapeHtml(opt_data.label), '</a></div>');
  return opt_sb ? '' : output.toString();
};
