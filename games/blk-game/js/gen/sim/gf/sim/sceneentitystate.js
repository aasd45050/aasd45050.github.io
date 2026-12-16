goog.provide('gf.sim.SceneEntityState');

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
goog.require('gf.sim.EntityState');



/**
 * Source: /tmp/claude-0/-home-claude/d7f6f00c-983c-5d25-8296-6ce61dcbf05e/scratchpad/src/repos/blk-game/third_party/games-framework/src/gf/sim/sceneentity.simstate
 * @constructor
 * @extends {gf.sim.EntityState}
 * @param {!gf.sim.Entity} entity Entity that this object stores state for.
 * @param {gf.sim.VariableTable=} opt_variableTable A subclass's variable table.
 */
gf.sim.SceneEntityState = function(entity, opt_variableTable) {
  var variableTable = opt_variableTable || gf.sim.EntityState.getVariableTable(
      gf.sim.SceneEntityState.declareVariables, this);
  goog.base(this, entity, variableTable);
};
goog.inherits(gf.sim.SceneEntityState, gf.sim.EntityState);




/**
 * @override
 */
gf.sim.SceneEntityState.declareVariables = function(variableList) {
  gf.sim.EntityState.declareVariables(variableList);
};
