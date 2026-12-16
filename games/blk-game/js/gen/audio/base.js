goog.provide('blk.assets.audio.BaseSounds');

goog.require('gf');
goog.require('gf.audio.Cue');
goog.require('gf.assets.DataSource');
goog.require('gf.audio.JsonSoundBank');
goog.require('gf.audio.PlaylistMode');
goog.require('gf.audio.SoundBank');



/**
 * @constructor
 * @extends {gf.audio.SoundBank}
 * @param {!gf.assets.AssetManager} assetManager Asset manager.
 * @param {AudioContext} context Audio context.
 */
blk.assets.audio.BaseSounds = function(assetManager, context) {
  goog.base(
      this,
      assetManager,
      context,
      gf.BIN_PATH + 'assets/audio/base',
      'BaseSounds', [
        new gf.assets.DataSource('audio/wav', 'base.wav', 137870)], [
        new gf.audio.Cue(
            'click',
            gf.audio.PlaylistMode.RANDOM, [
              new gf.audio.Cue.Variant(0, 106)]),
        new gf.audio.Cue(
            'player_join',
            gf.audio.PlaylistMode.RANDOM, [
              new gf.audio.Cue.Variant(206, 516)]),
        new gf.audio.Cue(
            'player_leave',
            gf.audio.PlaylistMode.RANDOM, [
              new gf.audio.Cue.Variant(822, 642)])]);
};
goog.inherits(blk.assets.audio.BaseSounds, gf.audio.SoundBank);


/**
 * Creates an instance of the sound bank, switching to the JSON version
 * when running with a build daemon.
 * @param {!gf.assets.AssetManager} assetManager Asset manager.
 * @param {AudioContext} context Audio context.
 * @return {!gf.audio.SoundBank} An instance of the sound bank.
 */
blk.assets.audio.BaseSounds.create = function(assetManager, context) {
  if (gf.BUILD_CLIENT && assetManager.runtime.buildClient) {
    return new gf.audio.JsonSoundBank(
        assetManager.runtime,
        assetManager,
        context,
        gf.BIN_PATH + 'assets/audio/base/base.json');
  } else {
    return new blk.assets.audio.BaseSounds(assetManager, context);
  }
};
