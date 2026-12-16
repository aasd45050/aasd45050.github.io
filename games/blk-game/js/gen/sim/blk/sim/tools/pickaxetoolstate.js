goog.provide('blk.sim.tools.PickaxeToolState');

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
goog.require('blk.sim.ToolState');



/**
 * Source: /tmp/claude-0/-home-claude/d7f6f00c-983c-5d25-8296-6ce61dcbf05e/scratchpad/src/repos/blk-game/src/blk/sim/tools/pickaxetool.simstate
 * @constructor
 * @extends {blk.sim.ToolState}
 * @param {!gf.sim.Entity} entity Entity that this object stores state for.
 * @param {gf.sim.VariableTable=} opt_variableTable A subclass's variable table.
 */
blk.sim.tools.PickaxeToolState = function(entity, opt_variableTable) {
  var variableTable = opt_variableTable || gf.sim.EntityState.getVariableTable(
      blk.sim.tools.PickaxeToolState.declareVariables, this);
  goog.base(this, entity, variableTable);
};
goog.inherits(blk.sim.tools.PickaxeToolState, blk.sim.ToolState);




/**
 * @override
 */
blk.sim.tools.PickaxeToolState.declareVariables = function(variableList) {
  blk.sim.ToolState.declareVariables(variableList);
};
