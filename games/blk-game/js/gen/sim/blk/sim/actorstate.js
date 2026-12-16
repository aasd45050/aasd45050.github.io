goog.provide('blk.sim.ActorState');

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
goog.require('blk.sim.ModelState');



/**
 * Source: /tmp/claude-0/-home-claude/d7f6f00c-983c-5d25-8296-6ce61dcbf05e/scratchpad/src/repos/blk-game/src/blk/sim/actor.simstate
 * @constructor
 * @extends {blk.sim.ModelState}
 * @param {!gf.sim.Entity} entity Entity that this object stores state for.
 * @param {gf.sim.VariableTable=} opt_variableTable A subclass's variable table.
 */
blk.sim.ActorState = function(entity, opt_variableTable) {
  var variableTable = opt_variableTable || gf.sim.EntityState.getVariableTable(
      blk.sim.ActorState.declareVariables, this);
  goog.base(this, entity, variableTable);

  /**
   * @private
   * @type {!number}
   */
  this.heldToolId_ = gf.sim.NO_ENTITY_ID;

  /**
   * @private
   * @type {blk.sim.Tool|undefined}
   */
  this.heldToolIdEntity_ = undefined;

  /**
   * @private
   * @type {number}
   */
  this.heldToolIdOrdinal_ = variableTable.getOrdinal(
      blk.sim.ActorState.tags_.heldToolId);
};
goog.inherits(blk.sim.ActorState, blk.sim.ModelState);


/**
 * @private
 * @type {!Object.<number>}
 */
blk.sim.ActorState.tags_ = {
  heldToolId: gf.sim.Variable.getUniqueTag()
};


/**
 * Gets the value of heldToolId.
 * @return {!number} Current value.
 */
blk.sim.ActorState.prototype.getHeldToolId = function() {
  return this.heldToolId_;
};
/**
 * Gets a cached entity reference for heldToolId.
 * @return {blk.sim.Tool} Current value.
 */
blk.sim.ActorState.prototype.getHeldToolIdEntity = function() {
  if (this.heldToolIdEntity_ === undefined) {
    if (!this.heldToolId_) {
      this.heldToolIdEntity_ = null;
    } else {
      this.heldToolIdEntity_ = /** @type {blk.sim.Tool} */ (
          this.entity.getSimulator().getEntity(this.heldToolId_));
    }
  }
  return this.heldToolIdEntity_;
};


/**
 * Sets the value of heldToolId.
 * @param {!number} value New value.
 */
blk.sim.ActorState.prototype.setHeldToolId = function(value) {
  if (this.heldToolId_ != value) {
    this.heldToolId_ = value;
    this.setVariableDirty(this.heldToolIdOrdinal_);
    
    this.heldToolIdEntity_ = undefined;
  }
};


/**
 * @override
 */
blk.sim.ActorState.declareVariables = function(variableList) {
  blk.sim.ModelState.declareVariables(variableList);
  variableList.push(new gf.sim.Variable.EntityID(
      blk.sim.ActorState.tags_.heldToolId,
      0,
      blk.sim.ActorState.prototype.getHeldToolId,
      blk.sim.ActorState.prototype.setHeldToolId));
};
