goog.provide('blk.sim.WorldState');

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
goog.require('gf.sim.SceneEntityState');



/**
 * Source: /tmp/claude-0/-home-claude/d7f6f00c-983c-5d25-8296-6ce61dcbf05e/scratchpad/src/repos/blk-game/src/blk/sim/world.simstate
 * @constructor
 * @extends {gf.sim.SceneEntityState}
 * @param {!gf.sim.Entity} entity Entity that this object stores state for.
 * @param {gf.sim.VariableTable=} opt_variableTable A subclass's variable table.
 */
blk.sim.WorldState = function(entity, opt_variableTable) {
  var variableTable = opt_variableTable || gf.sim.EntityState.getVariableTable(
      blk.sim.WorldState.declareVariables, this);
  goog.base(this, entity, variableTable);

  /**
   * @private
   * @type {!number}
   */
  this.testVar_ = 0;

  /**
   * @private
   * @type {number}
   */
  this.testVarOrdinal_ = variableTable.getOrdinal(
      blk.sim.WorldState.tags_.testVar);
};
goog.inherits(blk.sim.WorldState, gf.sim.SceneEntityState);


/**
 * @private
 * @type {!Object.<number>}
 */
blk.sim.WorldState.tags_ = {
  testVar: gf.sim.Variable.getUniqueTag()
};


/**
 * Gets the value of testVar.
 * @return {!number} Current value.
 */
blk.sim.WorldState.prototype.getTestVar = function() {
  return this.testVar_;
};


/**
 * Sets the value of testVar.
 * @param {!number} value New value.
 */
blk.sim.WorldState.prototype.setTestVar = function(value) {
  if (this.testVar_ != value) {
    this.testVar_ = value;
    this.setVariableDirty(this.testVarOrdinal_);
    
  }
};


/**
 * @override
 */
blk.sim.WorldState.declareVariables = function(variableList) {
  gf.sim.SceneEntityState.declareVariables(variableList);
  variableList.push(new gf.sim.Variable.Float(
      blk.sim.WorldState.tags_.testVar,
      0,
      blk.sim.WorldState.prototype.getTestVar,
      blk.sim.WorldState.prototype.setTestVar));
};
