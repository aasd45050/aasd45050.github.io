// This file was automatically generated from settingsscreen.soy.
// Please don't edit this file by hand.

goog.provide('blk.ui.screens.settingsscreen');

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
blk.ui.screens.settingsscreen.content = function(opt_data, opt_sb) {
  var output = opt_sb || new soy.StringBuilder();
  /** @desc Settings and configuration header label. */
  var MSG_UNNAMED_454 = goog.getMsg('Settings');
  /** @desc User name settings header. */
  var MSG_UNNAMED_456 = goog.getMsg('Name:');
  /** @desc Settings related to mouse input. */
  var MSG_UNNAMED_458 = goog.getMsg('Mouse:');
  /** @desc Enable mouse lock on focus to the control. */
  var MSG_UNNAMED_460 = goog.getMsg('Mouse Lock');
  /** @desc Sensitivity of the mouse adjustment settings header. */
  var MSG_UNNAMED_462 = goog.getMsg('Sensitivity:');
  /** @desc Reset the value to the default. */
  var MSG_UNNAMED_464 = goog.getMsg('reset');
  /** @desc View distance (how far the user can see) settings header. */
  var MSG_UNNAMED_466 = goog.getMsg('View Distance:');
  /** @desc Reset the value to the default. */
  var MSG_UNNAMED_468 = goog.getMsg('reset');
  /** @desc Audio/music settings header. */
  var MSG_UNNAMED_470 = goog.getMsg('Audio:');
  /** @desc Enable sound effects. */
  var MSG_UNNAMED_472 = goog.getMsg('Sound FX');
  /** @desc Enable music. */
  var MSG_UNNAMED_474 = goog.getMsg('Music');
  var param263 = new soy.StringBuilder();
  blk.ui.popups.buttonSave({focusDefault: true}, param263);
  blk.ui.popups.buttonClose({focusDefault: false}, param263);
  blk.ui.popups.simpleDialog(soy.$$augmentMap(opt_data, {header: MSG_UNNAMED_454, body: '<div class="' + goog.getCssName('blkSettingsRow') + '"><div class="' + goog.getCssName('blkSettingsLabel') + '">' + MSG_UNNAMED_456 + '</div><div class="' + goog.getCssName('blkSettingsValue') + '"><input class="' + goog.getCssName('blkSettingsInput') + ' ' + goog.getCssName('blkSettingsNameValue') + '" type="text"/></div></div><div class="' + goog.getCssName('blkSettingsRow') + ' ' + goog.getCssName('blkSettingsSensitivitySlider') + '"><div class="' + goog.getCssName('blkSettingsLabel') + '">' + MSG_UNNAMED_458 + '</div><div class="' + goog.getCssName('blkSettingsValue') + '"><div class="' + goog.getCssName('blkSettingsCheckbox') + ' ' + goog.getCssName('blkSettingsMouseLock') + '"><input type="checkbox" class="' + goog.getCssName('blkSettingsCheckboxInput') + '"/>' + MSG_UNNAMED_460 + '</div><span class="' + goog.getCssName('blkSettingsLeft') + '">' + MSG_UNNAMED_462 + ' </span><input class="' + goog.getCssName('blkSettingsSlider') + '" type="range" min="1" max="100" /><div class="' + goog.getCssName('blkSettingsSliderLabel') + '"></div> <div class="' + goog.getCssName('blkSettingsSliderReset') + '">' + MSG_UNNAMED_464 + '</div></div></div><!--<div class="' + goog.getCssName('blkSettingsRow') + ' ' + goog.getCssName('blkSettingsDistanceSlider') + '"><div class="' + goog.getCssName('blkSettingsLabel') + '">' + MSG_UNNAMED_466 + '</div><div class="' + goog.getCssName('blkSettingsValue') + '"><input class="' + goog.getCssName('blkSettingsSlider') + '" type="range" min="1" max="100" /><div class="' + goog.getCssName('blkSettingsSliderLabel') + '"></div> <div class="' + goog.getCssName('blkSettingsSliderReset') + '">' + MSG_UNNAMED_468 + '</div></div></div>--><div class="' + goog.getCssName('blkSettingsRow') + ' ' + goog.getCssName('blkSettingsAudio') + '"><div class="' + goog.getCssName('blkSettingsLabel') + '">' + MSG_UNNAMED_470 + '</div><div class="' + goog.getCssName('blkSettingsValue') + '"><div class="' + goog.getCssName('blkSettingsCheckbox') + ' ' + goog.getCssName('blkSettingsSoundFx') + '"><input type="checkbox" class="' + goog.getCssName('blkSettingsCheckboxInput') + '"/>' + MSG_UNNAMED_472 + '</div><div class="' + goog.getCssName('blkSettingsCheckbox') + ' ' + goog.getCssName('blkSettingsMusic') + '"><input type="checkbox" class="' + goog.getCssName('blkSettingsCheckboxInput') + '"/>' + MSG_UNNAMED_474 + '</div></div></div>', buttons: param263.toString()}), output);
  return opt_sb ? '' : output.toString();
};
