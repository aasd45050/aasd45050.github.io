goog.provide('blk.sim.controllers.FpsControllerState');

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
goog.require('blk.sim.ControllerState');



/**
 * Source: /tmp/claude-0/-home-claude/d7f6f00c-983c-5d25-8296-6ce61dcbf05e/scratchpad/src/repos/blk-game/src/blk/sim/controllers/fpscontroller.simstate
 * @constructor
 * @extends {blk.sim.ControllerState}
 * @param {!gf.sim.Entity} entity Entity that this object stores state for.
 * @param {gf.sim.VariableTable=} opt_variableTable A subclass's variable table.
 */
blk.sim.controllers.FpsControllerState = function(entity, opt_variableTable) {
  var variableTable = opt_variableTable || gf.sim.EntityState.getVariableTable(
      blk.sim.controllers.FpsControllerState.declareVariables, this);
  goog.base(this, entity, variableTable);

  /**
   * @private
   * @type {!number}
   */
  this.playerId_ = gf.sim.NO_ENTITY_ID;

  /**
   * @private
   * @type {blk.sim.Player|undefined}
   */
  this.playerIdEntity_ = undefined;

  /**
   * @private
   * @type {number}
   */
  this.playerIdOrdinal_ = variableTable.getOrdinal(
      blk.sim.controllers.FpsControllerState.tags_.playerId);
};
goog.inherits(blk.sim.controllers.FpsControllerState, blk.sim.ControllerState);


/**
 * @private
 * @type {!Object.<number>}
 */
blk.sim.controllers.FpsControllerState.tags_ = {
  playerId: gf.sim.Variable.getUniqueTag()
};


/**
 * Gets the value of playerId.
 * @return {!number} Current value.
 */
blk.sim.controllers.FpsControllerState.prototype.getPlayerId = function() {
  return this.playerId_;
};
/**
 * Gets a cached entity reference for playerId.
 * @return {blk.sim.Player} Current value.
 */
blk.sim.controllers.FpsControllerState.prototype.getPlayerIdEntity = function() {
  if (this.playerIdEntity_ === undefined) {
    if (!this.playerId_) {
      this.playerIdEntity_ = null;
    } else {
      this.playerIdEntity_ = /** @type {blk.sim.Player} */ (
          this.entity.getSimulator().getEntity(this.playerId_));
    }
  }
  return this.playerIdEntity_;
};


/**
 * Sets the value of playerId.
 * @param {!number} value New value.
 */
blk.sim.controllers.FpsControllerState.prototype.setPlayerId = function(value) {
  if (this.playerId_ != value) {
    this.playerId_ = value;
    this.setVariableDirty(this.playerIdOrdinal_);
    
    this.playerIdEntity_ = undefined;
  }
};


/**
 * @override
 */
blk.sim.controllers.FpsControllerState.declareVariables = function(variableList) {
  blk.sim.ControllerState.declareVariables(variableList);
  variableList.push(new gf.sim.Variable.EntityID(
      blk.sim.controllers.FpsControllerState.tags_.playerId,
      0,
      blk.sim.controllers.FpsControllerState.prototype.getPlayerId,
      blk.sim.controllers.FpsControllerState.prototype.setPlayerId));
};
