goog.provide('blk.assets.audio.Music');

goog.require('gf');
goog.require('gf.assets.DataSource');
goog.require('gf.audio.JsonTrackList');
goog.require('gf.audio.Track');
goog.require('gf.audio.TrackList');



/**
 * @constructor
 * @extends {gf.audio.TrackList}
 * @param {!gf.assets.AssetManager} assetManager Asset manager.
 * @param {AudioContext} context Audio context.
 */
blk.assets.audio.Music = function(assetManager, context) {
  var path = gf.BIN_PATH + 'assets/audio/music';
  goog.base(
      this,
      assetManager,
      context,
      path,
      'Music', [
        new gf.audio.Track(context, path, 'track1', 383380, [
          new gf.assets.DataSource('audio/ogg', 'track1.ogg', 4861360)])]);
};
goog.inherits(blk.assets.audio.Music, gf.audio.TrackList);


/**
 * Creates an instance of the track list, switching to the JSON version
 * when running with a build daemon.
 * @param {!gf.assets.AssetManager} assetManager Asset manager.
 * @param {AudioContext} context Audio context.
 * @return {!gf.audio.TrackList} An instance of the track list.
 */
blk.assets.audio.Music.create = function(assetManager, context) {
  if (gf.BUILD_CLIENT && assetManager.runtime.buildClient) {
    return new gf.audio.JsonTrackList(
        assetManager.runtime,
        assetManager,
        context,
        gf.BIN_PATH + 'assets/audio/music/music.json');
  } else {
    return new blk.assets.audio.Music(assetManager, context);
  }
};
