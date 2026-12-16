// This file was automatically generated from popups.soy.
// Please don't edit this file by hand.

goog.provide('blk.ui.popups');

goog.require('soy');
goog.require('soydata');
goog.require('soy.StringBuilder');


/**
 * @param {Object.<string, *>=} opt_data
 * @param {soy.StringBuilder=} opt_sb
 * @return {string}
 * @notypecheck
 */
blk.ui.popups.header_ = function(opt_data, opt_sb) {
  var output = opt_sb || new soy.StringBuilder();
  output.append('<div class="', goog.getCssName('blkPopupHeader'), '">', soy.$$escapeHtml(opt_data.header), '</div>');
  return opt_sb ? '' : output.toString();
};


/**
 * @param {Object.<string, *>=} opt_data
 * @param {soy.StringBuilder=} opt_sb
 * @return {string}
 * @notypecheck
 */
blk.ui.popups.body_ = function(opt_data, opt_sb) {
  var output = opt_sb || new soy.StringBuilder();
  output.append('<div class="', goog.getCssName('blkPopupBody'), '">', soy.$$filterNoAutoescape(opt_data.body), '</div>');
  return opt_sb ? '' : output.toString();
};


/**
 * @param {Object.<string, *>=} opt_data
 * @param {soy.StringBuilder=} opt_sb
 * @return {string}
 * @notypecheck
 */
blk.ui.popups.footer_ = function(opt_data, opt_sb) {
  var output = opt_sb || new soy.StringBuilder();
  output.append('<div class="', goog.getCssName('blkPopupFooter'), '">', (opt_data.buttons) ? soy.$$filterNoAutoescape(opt_data.buttons) : '', '</div>');
  return opt_sb ? '' : output.toString();
};


/**
 * @param {Object.<string, *>=} opt_data
 * @param {soy.StringBuilder=} opt_sb
 * @return {string}
 * @notypecheck
 */
blk.ui.popups.popupContainer = function(opt_data, opt_sb) {
  var output = opt_sb || new soy.StringBuilder();
  output.append('<div class="', goog.getCssName('blkPopupOuter'), '"><div class="', goog.getCssName('blkPopup'), '">', soy.$$filterNoAutoescape(opt_data.contents), '</div></div>');
  return opt_sb ? '' : output.toString();
};


/**
 * @param {Object.<string, *>=} opt_data
 * @param {soy.StringBuilder=} opt_sb
 * @return {string}
 * @notypecheck
 */
blk.ui.popups.simpleDialog = function(opt_data, opt_sb) {
  var output = opt_sb || new soy.StringBuilder();
  var param34 = new soy.StringBuilder();
  blk.ui.popups.header_(opt_data, param34);
  blk.ui.popups.body_(opt_data, param34);
  blk.ui.popups.footer_(opt_data, param34);
  blk.ui.popups.popupContainer(soy.$$augmentMap(opt_data, {contents: param34.toString()}), output);
  return opt_sb ? '' : output.toString();
};


/**
 * @param {Object.<string, *>=} opt_data
 * @param {soy.StringBuilder=} opt_sb
 * @return {string}
 * @notypecheck
 */
blk.ui.popups.button = function(opt_data, opt_sb) {
  var output = opt_sb || new soy.StringBuilder();
  output.append('<div class="', goog.getCssName('blkPopupButton'), (opt_data.focusDefault) ? ' ' + goog.getCssName('blkPopupButtonDefault') : '', '" data-id="', soy.$$escapeHtml(opt_data.id), '"><a class="', goog.getCssName('blkPopupButtonLabel'), '">', soy.$$escapeHtml(opt_data.label), '</a></div>');
  return opt_sb ? '' : output.toString();
};


/**
 * @param {Object.<string, *>=} opt_data
 * @param {soy.StringBuilder=} opt_sb
 * @return {string}
 * @notypecheck
 */
blk.ui.popups.buttonClose = function(opt_data, opt_sb) {
  var output = opt_sb || new soy.StringBuilder();
  /** @desc Close the browser tab. */
  var MSG_UNNAMED_442 = goog.getMsg('Close');
  blk.ui.popups.button(soy.$$augmentMap(opt_data, {id: 'close', label: MSG_UNNAMED_442}), output);
  return opt_sb ? '' : output.toString();
};


/**
 * @param {Object.<string, *>=} opt_data
 * @param {soy.StringBuilder=} opt_sb
 * @return {string}
 * @notypecheck
 */
blk.ui.popups.buttonReload = function(opt_data, opt_sb) {
  var output = opt_sb || new soy.StringBuilder();
  /** @desc Reloads the browser tab. */
  var MSG_UNNAMED_444 = goog.getMsg('Reload');
  blk.ui.popups.button(soy.$$augmentMap(opt_data, {id: 'reload', label: MSG_UNNAMED_444}), output);
  return opt_sb ? '' : output.toString();
};


/**
 * @param {Object.<string, *>=} opt_data
 * @param {soy.StringBuilder=} opt_sb
 * @return {string}
 * @notypecheck
 */
blk.ui.popups.buttonSave = function(opt_data, opt_sb) {
  var output = opt_sb || new soy.StringBuilder();
  /** @desc Saves the changes made in the dialog. */
  var MSG_UNNAMED_446 = goog.getMsg('Save');
  blk.ui.popups.button(soy.$$augmentMap(opt_data, {id: 'save', label: MSG_UNNAMED_446}), output);
  return opt_sb ? '' : output.toString();
};
