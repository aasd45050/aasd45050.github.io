// This file was automatically generated from mainmenuscreen.soy.
// Please don't edit this file by hand.

goog.provide('blk.ui.screens.mainmenuscreen');

goog.require('soy');
goog.require('soydata');
goog.require('soy.StringBuilder');


/**
 * @param {Object.<string, *>=} opt_data
 * @param {soy.StringBuilder=} opt_sb
 * @return {string}
 * @notypecheck
 */
blk.ui.screens.mainmenuscreen.content = function(opt_data, opt_sb) {
  var output = opt_sb || new soy.StringBuilder();
  /** @desc Introduction text. */
  var MSG_UNNAMED_516 = goog.getMsg('Welcome to my 20% project hacky game tech demo thingie!');
  /** @desc Link for more information about the game. */
  var MSG_UNNAMED_518 = goog.getMsg('More Information');
  /** @desc Single-player game button label. */
  var MSG_UNNAMED_520 = goog.getMsg('Single-player');
  /** @desc Multi-player game button label. */
  var MSG_UNNAMED_522 = goog.getMsg('Multi-player');
  /** @desc Settings and configuration button label. */
  var MSG_UNNAMED_524 = goog.getMsg('Settings');
  /** @desc Help button label. */
  var MSG_UNNAMED_526 = goog.getMsg('Help');
  output.append('<div class="', goog.getCssName('blkMainMenuOuter'), '"><div class="', goog.getCssName('blkMainMenu'), '"><div class="', goog.getCssName('blkMainMenuHeader'), '">BLK, by <a href="http://twitter.com/benvanik" target="_blank">@benvanik</a></div><div class="', goog.getCssName('blkMainMenuBody'), '">TODO: some awesome logo or something<br/>', MSG_UNNAMED_516, '<br/><a href="." target="_blank">', MSG_UNNAMED_518, '</a><br/><table class="', goog.getCssName('blkMainMenuModes'), '"><tr><td class="', goog.getCssName('blkMainMenuSinglePlayerButton'), '">', MSG_UNNAMED_520, '</td><td class="', goog.getCssName('blkMainMenuMultiPlayerButton'), '">', MSG_UNNAMED_522, '</td></tr></table></div><table class="', goog.getCssName('blkMainMenuTools'), '"><tr><td class="', goog.getCssName('blkMainMenuSettingsButton'), '">', MSG_UNNAMED_524, '</td><td class="', goog.getCssName('blkMainMenuHelpButton'), '">', MSG_UNNAMED_526, '</td></tr></table></div></div>');
  return opt_sb ? '' : output.toString();
};
