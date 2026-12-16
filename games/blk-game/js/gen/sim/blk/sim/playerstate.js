goog.provide('blk.sim.PlayerState');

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
 * Source: /tmp/claude-0/-home-claude/d7f6f00c-983c-5d25-8296-6ce61dcbf05e/scratchpad/src/repos/blk-game/src/blk/sim/player.simstate
 * @constructor
 * @extends {gf.sim.EntityState}
 * @param {!gf.sim.Entity} entity Entity that this object stores state for.
 * @param {gf.sim.VariableTable=} opt_variableTable A subclass's variable table.
 */
blk.sim.PlayerState = function(entity, opt_variableTable) {
  var variableTable = opt_variableTable || gf.sim.EntityState.getVariableTable(
      blk.sim.PlayerState.declareVariables, this);
  goog.base(this, entity, variableTable);

  /**
   * @private
   * @type {!string}
   */
  this.userId_ = '';

  /**
   * @private
   * @type {gf.net.User|undefined}
   */
  this.userIdUser_ = undefined;

  /**
   * @private
   * @type {number}
   */
  this.userIdOrdinal_ = variableTable.getOrdinal(
      blk.sim.PlayerState.tags_.userId);

  /**
   * @private
   * @type {!number}
   */
  this.actorId_ = gf.sim.NO_ENTITY_ID;

  /**
   * @private
   * @type {blk.sim.Actor|undefined}
   */
  this.actorIdEntity_ = undefined;

  /**
   * @private
   * @type {number}
   */
  this.actorIdOrdinal_ = variableTable.getOrdinal(
      blk.sim.PlayerState.tags_.actorId);

  /**
   * @private
   * @type {!number}
   */
  this.controllerId_ = gf.sim.NO_ENTITY_ID;

  /**
   * @private
   * @type {blk.sim.Controller|undefined}
   */
  this.controllerIdEntity_ = undefined;

  /**
   * @private
   * @type {number}
   */
  this.controllerIdOrdinal_ = variableTable.getOrdinal(
      blk.sim.PlayerState.tags_.controllerId);

  /**
   * @private
   * @type {!number}
   */
  this.cameraId_ = gf.sim.NO_ENTITY_ID;

  /**
   * @private
   * @type {blk.sim.Camera|undefined}
   */
  this.cameraIdEntity_ = undefined;

  /**
   * @private
   * @type {number}
   */
  this.cameraIdOrdinal_ = variableTable.getOrdinal(
      blk.sim.PlayerState.tags_.cameraId);

  /**
   * @private
   * @type {!number}
   */
  this.inventoryId_ = gf.sim.NO_ENTITY_ID;

  /**
   * @private
   * @type {blk.sim.Inventory|undefined}
   */
  this.inventoryIdEntity_ = undefined;

  /**
   * @private
   * @type {number}
   */
  this.inventoryIdOrdinal_ = variableTable.getOrdinal(
      blk.sim.PlayerState.tags_.inventoryId);
};
goog.inherits(blk.sim.PlayerState, gf.sim.EntityState);


/**
 * @private
 * @type {!Object.<number>}
 */
blk.sim.PlayerState.tags_ = {
  userId: gf.sim.Variable.getUniqueTag(),
  actorId: gf.sim.Variable.getUniqueTag(),
  controllerId: gf.sim.Variable.getUniqueTag(),
  cameraId: gf.sim.Variable.getUniqueTag(),
  inventoryId: gf.sim.Variable.getUniqueTag()
};


/**
 * Gets the value of userId.
 * @return {!string} Current value.
 */
blk.sim.PlayerState.prototype.getUserId = function() {
  return this.userId_;
};
/**
 * Gets a cached user reference for userId.
 * @return {gf.net.User} Current value.
 */
blk.sim.PlayerState.prototype.getUserIdUser = function() {
  if (this.userIdUser_ === undefined) {
    if (!this.userId_) {
      this.userIdUser_ = null;
    } else {
      this.userIdUser_ =
          this.entity.getSimulator().getUser(this.userId_);
    }
  }
  return this.userIdUser_;
};


/**
 * Sets the value of userId.
 * @param {!string} value New value.
 */
blk.sim.PlayerState.prototype.setUserId = function(value) {
  if (this.userId_ != value) {
    this.userId_ = value;
    this.setVariableDirty(this.userIdOrdinal_);
    
    this.userIdUser_ = undefined;
  }
};


/**
 * Gets the value of actorId.
 * @return {!number} Current value.
 */
blk.sim.PlayerState.prototype.getActorId = function() {
  return this.actorId_;
};
/**
 * Gets a cached entity reference for actorId.
 * @return {blk.sim.Actor} Current value.
 */
blk.sim.PlayerState.prototype.getActorIdEntity = function() {
  if (this.actorIdEntity_ === undefined) {
    if (!this.actorId_) {
      this.actorIdEntity_ = null;
    } else {
      this.actorIdEntity_ = /** @type {blk.sim.Actor} */ (
          this.entity.getSimulator().getEntity(this.actorId_));
    }
  }
  return this.actorIdEntity_;
};


/**
 * Sets the value of actorId.
 * @param {!number} value New value.
 */
blk.sim.PlayerState.prototype.setActorId = function(value) {
  if (this.actorId_ != value) {
    this.actorId_ = value;
    this.setVariableDirty(this.actorIdOrdinal_);
    
    this.actorIdEntity_ = undefined;
  }
};


/**
 * Gets the value of controllerId.
 * @return {!number} Current value.
 */
blk.sim.PlayerState.prototype.getControllerId = function() {
  return this.controllerId_;
};
/**
 * Gets a cached entity reference for controllerId.
 * @return {blk.sim.Controller} Current value.
 */
blk.sim.PlayerState.prototype.getControllerIdEntity = function() {
  if (this.controllerIdEntity_ === undefined) {
    if (!this.controllerId_) {
      this.controllerIdEntity_ = null;
    } else {
      this.controllerIdEntity_ = /** @type {blk.sim.Controller} */ (
          this.entity.getSimulator().getEntity(this.controllerId_));
    }
  }
  return this.controllerIdEntity_;
};


/**
 * Sets the value of controllerId.
 * @param {!number} value New value.
 */
blk.sim.PlayerState.prototype.setControllerId = function(value) {
  if (this.controllerId_ != value) {
    this.controllerId_ = value;
    this.setVariableDirty(this.controllerIdOrdinal_);
    
    this.controllerIdEntity_ = undefined;
  }
};


/**
 * Gets the value of cameraId.
 * @return {!number} Current value.
 */
blk.sim.PlayerState.prototype.getCameraId = function() {
  return this.cameraId_;
};
/**
 * Gets a cached entity reference for cameraId.
 * @return {blk.sim.Camera} Current value.
 */
blk.sim.PlayerState.prototype.getCameraIdEntity = function() {
  if (this.cameraIdEntity_ === undefined) {
    if (!this.cameraId_) {
      this.cameraIdEntity_ = null;
    } else {
      this.cameraIdEntity_ = /** @type {blk.sim.Camera} */ (
          this.entity.getSimulator().getEntity(this.cameraId_));
    }
  }
  return this.cameraIdEntity_;
};


/**
 * Sets the value of cameraId.
 * @param {!number} value New value.
 */
blk.sim.PlayerState.prototype.setCameraId = function(value) {
  if (this.cameraId_ != value) {
    this.cameraId_ = value;
    this.setVariableDirty(this.cameraIdOrdinal_);
    
    this.cameraIdEntity_ = undefined;
  }
};


/**
 * Gets the value of inventoryId.
 * @return {!number} Current value.
 */
blk.sim.PlayerState.prototype.getInventoryId = function() {
  return this.inventoryId_;
};
/**
 * Gets a cached entity reference for inventoryId.
 * @return {blk.sim.Inventory} Current value.
 */
blk.sim.PlayerState.prototype.getInventoryIdEntity = function() {
  if (this.inventoryIdEntity_ === undefined) {
    if (!this.inventoryId_) {
      this.inventoryIdEntity_ = null;
    } else {
      this.inventoryIdEntity_ = /** @type {blk.sim.Inventory} */ (
          this.entity.getSimulator().getEntity(this.inventoryId_));
    }
  }
  return this.inventoryIdEntity_;
};


/**
 * Sets the value of inventoryId.
 * @param {!number} value New value.
 */
blk.sim.PlayerState.prototype.setInventoryId = function(value) {
  if (this.inventoryId_ != value) {
    this.inventoryId_ = value;
    this.setVariableDirty(this.inventoryIdOrdinal_);
    
    this.inventoryIdEntity_ = undefined;
  }
};


/**
 * @override
 */
blk.sim.PlayerState.declareVariables = function(variableList) {
  gf.sim.EntityState.declareVariables(variableList);
  variableList.push(new gf.sim.Variable.UserID(
      blk.sim.PlayerState.tags_.userId,
      0,
      blk.sim.PlayerState.prototype.getUserId,
      blk.sim.PlayerState.prototype.setUserId));
  variableList.push(new gf.sim.Variable.EntityID(
      blk.sim.PlayerState.tags_.actorId,
      0,
      blk.sim.PlayerState.prototype.getActorId,
      blk.sim.PlayerState.prototype.setActorId));
  variableList.push(new gf.sim.Variable.EntityID(
      blk.sim.PlayerState.tags_.controllerId,
      0,
      blk.sim.PlayerState.prototype.getControllerId,
      blk.sim.PlayerState.prototype.setControllerId));
  variableList.push(new gf.sim.Variable.EntityID(
      blk.sim.PlayerState.tags_.cameraId,
      0,
      blk.sim.PlayerState.prototype.getCameraId,
      blk.sim.PlayerState.prototype.setCameraId));
  variableList.push(new gf.sim.Variable.EntityID(
      blk.sim.PlayerState.tags_.inventoryId,
      0,
      blk.sim.PlayerState.prototype.getInventoryId,
      blk.sim.PlayerState.prototype.setInventoryId));
};
