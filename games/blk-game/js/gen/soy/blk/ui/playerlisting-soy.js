// This file was automatically generated from playerlisting.soy.
// Please don't edit this file by hand.

goog.provide('blk.ui.playerlisting');

goog.require('soy');
goog.require('soydata');
goog.require('soy.StringBuilder');


/**
 * @param {Object.<string, *>=} opt_data
 * @param {soy.StringBuilder=} opt_sb
 * @return {string}
 * @notypecheck
 */
blk.ui.playerlisting.listing = function(opt_data, opt_sb) {
  var output = opt_sb || new soy.StringBuilder();
  output.append('<div class="', goog.getCssName('blkPlayerListing'), '"><div class="', goog.getCssName('blkPlayerListingHeader'), '"></div><div class="', goog.getCssName('blkPlayerListingBody'), '"></div><div class="', goog.getCssName('blkPlayerListingFooter'), '"></div></div>');
  return opt_sb ? '' : output.toString();
};


/**
 * @param {Object.<string, *>=} opt_data
 * @param {soy.StringBuilder=} opt_sb
 * @return {string}
 * @notypecheck
 */
blk.ui.playerlisting.player = function(opt_data, opt_sb) {
  var output = opt_sb || new soy.StringBuilder();
  output.append('<div class="', goog.getCssName('blkPlayerEntry'), '"><div class="', goog.getCssName('blkPlayerEntryMeter'), ' ', (opt_data.latency < 30) ? goog.getCssName('blkPlayerEntryMeter4') : (opt_data.latency < 60) ? goog.getCssName('blkPlayerEntryMeter3') : (opt_data.latency < 100) ? goog.getCssName('blkPlayerEntryMeter2') : (opt_data.latency < 150) ? goog.getCssName('blkPlayerEntryMeter1') : goog.getCssName('blkPlayerEntryMeter0'), '"></div><div class="', goog.getCssName('blkPlayerEntryName'), '">', soy.$$escapeHtml(opt_data.displayName), ' <span class="', goog.getCssName('blkPlayerEntryId'), '"><!-- (', soy.$$escapeHtml(opt_data.sessionId), ')--></span></div></div>');
  return opt_sb ? '' : output.toString();
};
