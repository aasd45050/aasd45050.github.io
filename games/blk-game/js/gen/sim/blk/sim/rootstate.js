goog.provide('blk.sim.RootState');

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
 * Source: /tmp/claude-0/-home-claude/d7f6f00c-983c-5d25-8296-6ce61dcbf05e/scratchpad/src/repos/blk-game/src/blk/sim/root.simstate
 * @constructor
 * @extends {gf.sim.EntityState}
 * @param {!gf.sim.Entity} entity Entity that this object stores state for.
 * @param {gf.sim.VariableTable=} opt_variableTable A subclass's variable table.
 */
blk.sim.RootState = function(entity, opt_variableTable) {
  var variableTable = opt_variableTable || gf.sim.EntityState.getVariableTable(
      blk.sim.RootState.declareVariables, this);
  goog.base(this, entity, variableTable);

  /**
   * @private
   * @type {!number}
   */
  this.worldId_ = gf.sim.NO_ENTITY_ID;

  /**
   * @private
   * @type {blk.sim.World|undefined}
   */
  this.worldIdEntity_ = undefined;

  /**
   * @private
   * @type {number}
   */
  this.worldIdOrdinal_ = variableTable.getOrdinal(
      blk.sim.RootState.tags_.worldId);
};
goog.inherits(blk.sim.RootState, gf.sim.EntityState);


/**
 * @private
 * @type {!Object.<number>}
 */
blk.sim.RootState.tags_ = {
  worldId: gf.sim.Variable.getUniqueTag()
};


/**
 * Gets the value of worldId.
 * @return {!number} Current value.
 */
blk.sim.RootState.prototype.getWorldId = function() {
  return this.worldId_;
};
/**
 * Gets a cached entity reference for worldId.
 * @return {blk.sim.World} Current value.
 */
blk.sim.RootState.prototype.getWorldIdEntity = function() {
  if (this.worldIdEntity_ === undefined) {
    if (!this.worldId_) {
      this.worldIdEntity_ = null;
    } else {
      this.worldIdEntity_ = /** @type {blk.sim.World} */ (
          this.entity.getSimulator().getEntity(this.worldId_));
    }
  }
  return this.worldIdEntity_;
};


/**
 * Sets the value of worldId.
 * @param {!number} value New value.
 */
blk.sim.RootState.prototype.setWorldId = function(value) {
  if (this.worldId_ != value) {
    this.worldId_ = value;
    this.setVariableDirty(this.worldIdOrdinal_);
    
    this.worldIdEntity_ = undefined;
  }
};


/**
 * @override
 */
blk.sim.RootState.declareVariables = function(variableList) {
  gf.sim.EntityState.declareVariables(variableList);
  variableList.push(new gf.sim.Variable.EntityID(
      blk.sim.RootState.tags_.worldId,
      0,
      blk.sim.RootState.prototype.getWorldId,
      blk.sim.RootState.prototype.setWorldId));
};
