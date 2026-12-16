goog.provide('blk.assets.blocksets.simple');

goog.require('gf');
goog.require('gf.assets.DataSource');
goog.require('gf.graphics.ImageInfo');
goog.require('gf.graphics.JsonTexture');
goog.require('gf.graphics.LoadableTexture');



/**
 * Source: assets/blocksets/simple.png
 * @constructor
 * @extends {gf.graphics.LoadableTexture}
 * @param {!gf.assets.AssetManager} assetManager Asset manager.
 * @param {!gf.graphics.GraphicsContext} context Graphics context.
 */
blk.assets.blocksets.simple = function(assetManager, context) {
  goog.base(
      this,
      assetManager,
      context,
      gf.BIN_PATH + 'assets/blocksets',
      'simple',
      new gf.graphics.ImageInfo(256, 256, 15, [
        [
          new gf.assets.DataSource('image/png', 'simple.png', 23183)
        ]
      ]));
  this.setupUniformSlots(16, 16);
};
goog.inherits(blk.assets.blocksets.simple, gf.graphics.LoadableTexture);


/**
 * Creates an instance of the texture, switching to the JSON version
 * when running with a build daemon.
 * @param {!gf.assets.AssetManager} assetManager Asset manager.
 * @param {!gf.graphics.GraphicsContext} context Graphics context.
 * @return {!gf.graphics.Texture} An instance of the texture.
 */
blk.assets.blocksets.simple.create = function(assetManager, context) {
  if (gf.BUILD_CLIENT && assetManager.runtime.buildClient) {
    return new gf.graphics.JsonTexture(
        assetManager,
        context,
        gf.BIN_PATH + 'assets/blocksets/simple.json',
        'simple');
  } else {
    return new blk.assets.blocksets.simple(assetManager, context);
  }
};
