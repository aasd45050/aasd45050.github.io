// This file was automatically generated from statusscreen.soy.
// Please don't edit this file by hand.

goog.provide('blk.ui.screens.statusscreen');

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
blk.ui.screens.statusscreen.error = function(opt_data, opt_sb) {
  var output = opt_sb || new soy.StringBuilder();
  /** @desc Error occurred in a part of the program. */
  var MSG_UNNAMED_478 = goog.getMsg(
      'Error in {$location}',
      {'location': soy.$$escapeHtml(opt_data.location)});
  var param295 = new soy.StringBuilder();
  blk.ui.popups.buttonReload({focusDefault: true}, param295);
  blk.ui.popups.buttonClose({focusDefault: false}, param295);
  blk.ui.popups.simpleDialog(soy.$$augmentMap(opt_data, {header: MSG_UNNAMED_478, body: soy.$$escapeHtml(opt_data.message) + '<br/>' + soy.$$escapeHtml(opt_data.arg), buttons: param295.toString()}), output);
  return opt_sb ? '' : output.toString();
};


/**
 * @param {Object.<string, *>=} opt_data
 * @param {soy.StringBuilder=} opt_sb
 * @return {string}
 * @notypecheck
 */
blk.ui.screens.statusscreen.connecting = function(opt_data, opt_sb) {
  var output = opt_sb || new soy.StringBuilder();
  /** @desc User is connecting to the server. */
  var MSG_UNNAMED_480 = goog.getMsg('Connecting...');
  /** @desc Attempting to connect to the given remote server. */
  var MSG_UNNAMED_482 = goog.getMsg(
      'Trying to connect to {$serverName}',
      {'serverName': soy.$$escapeHtml(opt_data.server_name)});
  blk.ui.popups.simpleDialog(soy.$$augmentMap(opt_data, {header: MSG_UNNAMED_480, body: MSG_UNNAMED_482}), output);
  return opt_sb ? '' : output.toString();
};


/**
 * @param {Object.<string, *>=} opt_data
 * @param {soy.StringBuilder=} opt_sb
 * @return {string}
 * @notypecheck
 */
blk.ui.screens.statusscreen.connectionFailed = function(opt_data, opt_sb) {
  var output = opt_sb || new soy.StringBuilder();
  /** @desc The user could not connect to the server. */
  var MSG_UNNAMED_484 = goog.getMsg('Connection Failed');
  var param315 = new soy.StringBuilder();
  switch (opt_data.reason) {
    case 2:
      /** @desc The client or server is too old. */
      var MSG_UNNAMED_486 = goog.getMsg('Version mismatch - reload and try again.');
      param315.append(MSG_UNNAMED_486);
      break;
    case 3:
      /** @desc Invalid data was detected on the network. */
      var MSG_UNNAMED_488 = goog.getMsg('Invalid/broken packet.');
      param315.append(MSG_UNNAMED_488);
      break;
    case 4:
      /** @desc User does not have access to the server. */
      var MSG_UNNAMED_490 = goog.getMsg('Access denied.');
      param315.append(MSG_UNNAMED_490);
      break;
    case 6:
      /** @desc User has been banned by an administrator. */
      var MSG_UNNAMED_492 = goog.getMsg('Banned by an administrator! Go away!');
      param315.append(MSG_UNNAMED_492);
      break;
    case 7:
      /** @desc Server is over capacity and the user cannot join yet. */
      var MSG_UNNAMED_494 = goog.getMsg('Server is full. Try again later.');
      param315.append(MSG_UNNAMED_494);
      break;
    default:
      /** @desc User's network has gone down or is too slow. */
      var MSG_UNNAMED_496 = goog.getMsg('Unable to contact the server or a timeout occurred while connecting. Check your network settings and try again, or contact the server admin.');
      param315.append(MSG_UNNAMED_496);
  }
  var param335 = new soy.StringBuilder();
  blk.ui.popups.buttonReload({focusDefault: true}, param335);
  blk.ui.popups.buttonClose({focusDefault: false}, param335);
  blk.ui.popups.simpleDialog(soy.$$augmentMap(opt_data, {header: MSG_UNNAMED_484, body: param315.toString(), buttons: param335.toString()}), output);
  return opt_sb ? '' : output.toString();
};


/**
 * @param {Object.<string, *>=} opt_data
 * @param {soy.StringBuilder=} opt_sb
 * @return {string}
 * @notypecheck
 */
blk.ui.screens.statusscreen.disconnected = function(opt_data, opt_sb) {
  var output = opt_sb || new soy.StringBuilder();
  /** @desc The user's connection to the server was lost. */
  var MSG_UNNAMED_498 = goog.getMsg('Connection Lost');
  var param345 = new soy.StringBuilder();
  switch (opt_data.reason) {
    case 1:
      /** @desc User's network has gone down or is too slow. */
      var MSG_UNNAMED_500 = goog.getMsg('Timeout while communicating with the server. Check your connection and try again.');
      param345.append(MSG_UNNAMED_500);
      break;
    case 2:
      /** @desc The client or server is too old. */
      var MSG_UNNAMED_502 = goog.getMsg('Version mismatch - reload and try again.');
      param345.append(MSG_UNNAMED_502);
      break;
    case 3:
      /** @desc Invalid data was detected on the network. */
      var MSG_UNNAMED_504 = goog.getMsg('Invalid/broken packet.');
      param345.append(MSG_UNNAMED_504);
      break;
    case 4:
      /** @desc User does not have access to the server. */
      var MSG_UNNAMED_506 = goog.getMsg('Access denied.');
      param345.append(MSG_UNNAMED_506);
      break;
    case 5:
      /** @desc User has been kicked by an administrator. */
      var MSG_UNNAMED_508 = goog.getMsg('Kicked by an administrator!');
      param345.append(MSG_UNNAMED_508);
      break;
    case 6:
      /** @desc User has been banned by an administrator. */
      var MSG_UNNAMED_510 = goog.getMsg('Banned by an administrator!');
      param345.append(MSG_UNNAMED_510);
      break;
    case 7:
      /** @desc Server is over capacity and the user cannot join yet. */
      var MSG_UNNAMED_512 = goog.getMsg('Server is full. Try again later.');
      param345.append(MSG_UNNAMED_512);
      break;
    default:
      /** @desc Something bad happened, but not sure what. */
      var MSG_UNNAMED_514 = goog.getMsg('Whoops.');
      param345.append(MSG_UNNAMED_514);
  }
  var param371 = new soy.StringBuilder();
  switch (opt_data.reason) {
    case 4:
    case 5:
    case 6:
      blk.ui.popups.buttonClose({focusDefault: true}, param371);
      break;
    default:
      blk.ui.popups.buttonReload({focusDefault: true}, param371);
      blk.ui.popups.buttonClose({focusDefault: false}, param371);
  }
  blk.ui.popups.simpleDialog(soy.$$augmentMap(opt_data, {header: MSG_UNNAMED_498, body: param345.toString(), buttons: param371.toString()}), output);
  return opt_sb ? '' : output.toString();
};
