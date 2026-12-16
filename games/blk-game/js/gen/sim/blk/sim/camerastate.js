goog.provide('blk.sim.CameraState');

goog.require('gf');
goog.require('gf.sim');
goog.require('gf.sim.EntityState');
goog.require('gf.sim.Variable');
goog.require('gf.sim.VariableFlag');
goog.require('goog.vec.Mat3');
goog.require('goog.vec.Mat4');
goog.require('goog.vec.Quaternion');
goog.require('goog.vec.Vec3');
goog.require('goog.vec.Vec4');
goog.require('gf.sim.SpatialEntityState');



/**
 * Source: /tmp/claude-0/-home-claude/d7f6f00c-983c-5d25-8296-6ce61dcbf05e/scratchpad/src/repos/blk-game/src/blk/sim/camera.simstate
 * @constructor
 * @extends {gf.sim.SpatialEntityState}
 * @param {!gf.sim.Entity} entity Entity that this object stores state for.
 * @param {gf.sim.VariableTable=} opt_variableTable A subclass's variable table.
 */
blk.sim.CameraState = function(entity, opt_variableTable) {
  var variableTable = opt_variableTable || gf.sim.EntityState.getVariableTable(
      blk.sim.CameraState.declareVariables, this);
  goog.base(this, entity, variableTable);
};
goog.inherits(blk.sim.CameraState, gf.sim.SpatialEntityState);




/**
 * @override
 */
blk.sim.CameraState.declareVariables = function(variableList) {
  gf.sim.SpatialEntityState.declareVariables(variableList);
};
