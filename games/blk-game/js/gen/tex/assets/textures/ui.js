goog.provide('blk.assets.textures.ui');

goog.require('gf');
goog.require('gf.assets.DataSource');
goog.require('gf.graphics.ImageInfo');
goog.require('gf.graphics.JsonTexture');
goog.require('gf.graphics.LoadableTexture');



/**
 * Source: assets/textures/ui.png
 * @constructor
 * @extends {gf.graphics.LoadableTexture}
 * @param {!gf.assets.AssetManager} assetManager Asset manager.
 * @param {!gf.graphics.GraphicsContext} context Graphics context.
 */
blk.assets.textures.ui = function(assetManager, context) {
  goog.base(
      this,
      assetManager,
      context,
      gf.BIN_PATH + 'assets/textures',
      'ui',
      new gf.graphics.ImageInfo(256, 256, 15, [
        [
          new gf.assets.DataSource('image/png', 'ui.png', 949)
        ]
      ]));
  this.setupUniformSlots(16, 16);
};
goog.inherits(blk.assets.textures.ui, gf.graphics.LoadableTexture);


/**
 * Creates an instance of the texture, switching to the JSON version
 * when running with a build daemon.
 * @param {!gf.assets.AssetManager} assetManager Asset manager.
 * @param {!gf.graphics.GraphicsContext} context Graphics context.
 * @return {!gf.graphics.Texture} An instance of the texture.
 */
blk.assets.textures.ui.create = function(assetManager, context) {
  if (gf.BUILD_CLIENT && assetManager.runtime.buildClient) {
    return new gf.graphics.JsonTexture(
        assetManager,
        context,
        gf.BIN_PATH + 'assets/textures/ui.json',
        'ui');
  } else {
    return new blk.assets.textures.ui(assetManager, context);
  }
};
