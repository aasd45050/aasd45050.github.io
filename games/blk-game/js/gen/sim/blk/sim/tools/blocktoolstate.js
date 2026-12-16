goog.provide('blk.sim.tools.BlockToolState');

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
 * Source: /tmp/claude-0/-home-claude/d7f6f00c-983c-5d25-8296-6ce61dcbf05e/scratchpad/src/repos/blk-game/src/blk/sim/tools/blocktool.simstate
 * @constructor
 * @extends {blk.sim.ToolState}
 * @param {!gf.sim.Entity} entity Entity that this object stores state for.
 * @param {gf.sim.VariableTable=} opt_variableTable A subclass's variable table.
 */
blk.sim.tools.BlockToolState = function(entity, opt_variableTable) {
  var variableTable = opt_variableTable || gf.sim.EntityState.getVariableTable(
      blk.sim.tools.BlockToolState.declareVariables, this);
  goog.base(this, entity, variableTable);

  /**
   * @private
   * @type {!number}
   */
  this.blockType_ = 0;

  /**
   * @private
   * @type {number}
   */
  this.blockTypeOrdinal_ = variableTable.getOrdinal(
      blk.sim.tools.BlockToolState.tags_.blockType);
};
goog.inherits(blk.sim.tools.BlockToolState, blk.sim.ToolState);


/**
 * @private
 * @type {!Object.<number>}
 */
blk.sim.tools.BlockToolState.tags_ = {
  blockType: gf.sim.Variable.getUniqueTag()
};


/**
 * Gets the value of blockType.
 * @return {!number} Current value.
 */
blk.sim.tools.BlockToolState.prototype.getBlockType = function() {
  return this.blockType_;
};


/**
 * Sets the value of blockType.
 * @param {!number} value New value.
 */
blk.sim.tools.BlockToolState.prototype.setBlockType = function(value) {
  if (this.blockType_ != value) {
    this.blockType_ = value;
    this.setVariableDirty(this.blockTypeOrdinal_);
    
  }
};


/**
 * @override
 */
blk.sim.tools.BlockToolState.declareVariables = function(variableList) {
  blk.sim.ToolState.declareVariables(variableList);
  variableList.push(new gf.sim.Variable.Integer(
      blk.sim.tools.BlockToolState.tags_.blockType,
      0,
      blk.sim.tools.BlockToolState.prototype.getBlockType,
      blk.sim.tools.BlockToolState.prototype.setBlockType));
};
