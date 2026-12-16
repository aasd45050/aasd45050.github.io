goog.provide('blk.assets.audio.BlockSounds');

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
blk.assets.audio.BlockSounds = function(assetManager, context) {
  goog.base(
      this,
      assetManager,
      context,
      gf.BIN_PATH + 'assets/audio/blocks',
      'BlockSounds', [
        new gf.assets.DataSource('audio/wav', 'blocks.wav', 776760)], [
        new gf.audio.Cue(
            'block_cloth',
            gf.audio.PlaylistMode.RANDOM, [
              new gf.audio.Cue.Variant(0, 405),
              new gf.audio.Cue.Variant(505, 410),
              new gf.audio.Cue.Variant(1015, 379),
              new gf.audio.Cue.Variant(1494, 491)]),
        new gf.audio.Cue(
            'block_grass',
            gf.audio.PlaylistMode.RANDOM, [
              new gf.audio.Cue.Variant(2085, 329),
              new gf.audio.Cue.Variant(2514, 369),
              new gf.audio.Cue.Variant(2983, 319),
              new gf.audio.Cue.Variant(3402, 374)]),
        new gf.audio.Cue(
            'block_gravel',
            gf.audio.PlaylistMode.RANDOM, [
              new gf.audio.Cue.Variant(3876, 390),
              new gf.audio.Cue.Variant(4366, 339),
              new gf.audio.Cue.Variant(4805, 314),
              new gf.audio.Cue.Variant(5219, 364)]),
        new gf.audio.Cue(
            'block_stone',
            gf.audio.PlaylistMode.RANDOM, [
              new gf.audio.Cue.Variant(5683, 339),
              new gf.audio.Cue.Variant(6122, 339),
              new gf.audio.Cue.Variant(6561, 294),
              new gf.audio.Cue.Variant(6955, 304)]),
        new gf.audio.Cue(
            'block_wood',
            gf.audio.PlaylistMode.RANDOM, [
              new gf.audio.Cue.Variant(7359, 273),
              new gf.audio.Cue.Variant(7732, 283),
              new gf.audio.Cue.Variant(8115, 263),
              new gf.audio.Cue.Variant(8478, 238)])]);
};
goog.inherits(blk.assets.audio.BlockSounds, gf.audio.SoundBank);


/**
 * Creates an instance of the sound bank, switching to the JSON version
 * when running with a build daemon.
 * @param {!gf.assets.AssetManager} assetManager Asset manager.
 * @param {AudioContext} context Audio context.
 * @return {!gf.audio.SoundBank} An instance of the sound bank.
 */
blk.assets.audio.BlockSounds.create = function(assetManager, context) {
  if (gf.BUILD_CLIENT && assetManager.runtime.buildClient) {
    return new gf.audio.JsonSoundBank(
        assetManager.runtime,
        assetManager,
        context,
        gf.BIN_PATH + 'assets/audio/blocks/blocks.json');
  } else {
    return new blk.assets.audio.BlockSounds(assetManager, context);
  }
};
