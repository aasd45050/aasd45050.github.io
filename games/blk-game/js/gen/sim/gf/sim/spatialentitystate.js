goog.provide('gf.sim.SpatialEntityState');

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
 * Source: /tmp/claude-0/-home-claude/d7f6f00c-983c-5d25-8296-6ce61dcbf05e/scratchpad/src/repos/blk-game/third_party/games-framework/src/gf/sim/spatialentity.simstate
 * @constructor
 * @extends {gf.sim.EntityState}
 * @param {!gf.sim.Entity} entity Entity that this object stores state for.
 * @param {gf.sim.VariableTable=} opt_variableTable A subclass's variable table.
 */
gf.sim.SpatialEntityState = function(entity, opt_variableTable) {
  var variableTable = opt_variableTable || gf.sim.EntityState.getVariableTable(
      gf.sim.SpatialEntityState.declareVariables, this);
  goog.base(this, entity, variableTable);

  /**
   * @private
   * @type {!goog.vec.Vec3.Float32}
   */
  this.position_ = goog.vec.Vec3.createFloat32();

  /**
   * @private
   * @type {number}
   */
  this.positionOrdinal_ = variableTable.getOrdinal(
      gf.sim.SpatialEntityState.tags_.position);

  /**
   * @private
   * @type {!goog.vec.Quaternion.Float32}
   */
  this.rotation_ = goog.vec.Quaternion.createFloat32();

  /**
   * @private
   * @type {number}
   */
  this.rotationOrdinal_ = variableTable.getOrdinal(
      gf.sim.SpatialEntityState.tags_.rotation);

  /**
   * @private
   * @type {!goog.vec.Vec3.Float32}
   */
  this.scale_ = goog.vec.Vec3.createFloat32();

  /**
   * @private
   * @type {number}
   */
  this.scaleOrdinal_ = variableTable.getOrdinal(
      gf.sim.SpatialEntityState.tags_.scale);

  /**
   * @private
   * @type {!number}
   */
  this.boundingRadius_ = 0;

  /**
   * @private
   * @type {number}
   */
  this.boundingRadiusOrdinal_ = variableTable.getOrdinal(
      gf.sim.SpatialEntityState.tags_.boundingRadius);

  /**
   * @private
   * @type {!goog.vec.Vec3.Float32}
   */
  this.velocity_ = goog.vec.Vec3.createFloat32();

  /**
   * @private
   * @type {number}
   */
  this.velocityOrdinal_ = variableTable.getOrdinal(
      gf.sim.SpatialEntityState.tags_.velocity);
};
goog.inherits(gf.sim.SpatialEntityState, gf.sim.EntityState);


/**
 * @private
 * @type {!Object.<number>}
 */
gf.sim.SpatialEntityState.tags_ = {
  position: gf.sim.Variable.getUniqueTag(),
  rotation: gf.sim.Variable.getUniqueTag(),
  scale: gf.sim.Variable.getUniqueTag(),
  boundingRadius: gf.sim.Variable.getUniqueTag(),
  velocity: gf.sim.Variable.getUniqueTag()
};


/**
 * Gets the value of position.
 * @return {!goog.vec.Vec3.Float32} Current value.
 */
gf.sim.SpatialEntityState.prototype.getPosition = function() {
  return this.position_;
};


/**
 * Sets the value of position.
 * @param {!goog.vec.Vec3.Float32} value New value.
 */
gf.sim.SpatialEntityState.prototype.setPosition = function(value) {
  if (!goog.vec.Vec3.equals(this.position_, value)) {
    goog.vec.Vec3.setFromArray(this.position_, value);
    this.setVariableDirty(this.positionOrdinal_);
    this.entity.invalidateTransform();
  }
};


/**
 * Gets the value of rotation.
 * @return {!goog.vec.Quaternion.Float32} Current value.
 */
gf.sim.SpatialEntityState.prototype.getRotation = function() {
  return this.rotation_;
};


/**
 * Sets the value of rotation.
 * @param {!goog.vec.Quaternion.Float32} value New value.
 */
gf.sim.SpatialEntityState.prototype.setRotation = function(value) {
  if (!goog.vec.Vec4.equals(this.rotation_, value)) {
    goog.vec.Quaternion.setFromArray(this.rotation_, value);
    this.setVariableDirty(this.rotationOrdinal_);
    this.entity.invalidateTransform();
  }
};


/**
 * Gets the value of scale.
 * @return {!goog.vec.Vec3.Float32} Current value.
 */
gf.sim.SpatialEntityState.prototype.getScale = function() {
  return this.scale_;
};


/**
 * Sets the value of scale.
 * @param {!goog.vec.Vec3.Float32} value New value.
 */
gf.sim.SpatialEntityState.prototype.setScale = function(value) {
  if (!goog.vec.Vec3.equals(this.scale_, value)) {
    goog.vec.Vec3.setFromArray(this.scale_, value);
    this.setVariableDirty(this.scaleOrdinal_);
    this.entity.invalidateTransform();
  }
};


/**
 * Gets the value of boundingRadius.
 * @return {!number} Current value.
 */
gf.sim.SpatialEntityState.prototype.getBoundingRadius = function() {
  return this.boundingRadius_;
};


/**
 * Sets the value of boundingRadius.
 * @param {!number} value New value.
 */
gf.sim.SpatialEntityState.prototype.setBoundingRadius = function(value) {
  if (this.boundingRadius_ != value) {
    this.boundingRadius_ = value;
    this.setVariableDirty(this.boundingRadiusOrdinal_);
    this.entity.invalidateTransform();
  }
};


/**
 * Gets the value of velocity.
 * @return {!goog.vec.Vec3.Float32} Current value.
 */
gf.sim.SpatialEntityState.prototype.getVelocity = function() {
  return this.velocity_;
};


/**
 * Sets the value of velocity.
 * @param {!goog.vec.Vec3.Float32} value New value.
 */
gf.sim.SpatialEntityState.prototype.setVelocity = function(value) {
  if (!goog.vec.Vec3.equals(this.velocity_, value)) {
    goog.vec.Vec3.setFromArray(this.velocity_, value);
    this.setVariableDirty(this.velocityOrdinal_);
    
  }
};


/**
 * @override
 */
gf.sim.SpatialEntityState.declareVariables = function(variableList) {
  gf.sim.EntityState.declareVariables(variableList);
  variableList.push(new gf.sim.Variable.Vec3(
      gf.sim.SpatialEntityState.tags_.position,
      gf.sim.VariableFlag.UPDATED_FREQUENTLY | gf.sim.VariableFlag.INTERPOLATED | gf.sim.VariableFlag.PREDICTED,
      gf.sim.SpatialEntityState.prototype.getPosition,
      gf.sim.SpatialEntityState.prototype.setPosition));
  variableList.push(new gf.sim.Variable.Quaternion(
      gf.sim.SpatialEntityState.tags_.rotation,
      gf.sim.VariableFlag.UPDATED_FREQUENTLY | gf.sim.VariableFlag.INTERPOLATED | gf.sim.VariableFlag.PREDICTED,
      gf.sim.SpatialEntityState.prototype.getRotation,
      gf.sim.SpatialEntityState.prototype.setRotation, true));
  variableList.push(new gf.sim.Variable.Vec3(
      gf.sim.SpatialEntityState.tags_.scale,
      gf.sim.VariableFlag.UPDATED_FREQUENTLY | gf.sim.VariableFlag.INTERPOLATED | gf.sim.VariableFlag.PREDICTED,
      gf.sim.SpatialEntityState.prototype.getScale,
      gf.sim.SpatialEntityState.prototype.setScale));
  variableList.push(new gf.sim.Variable.Float(
      gf.sim.SpatialEntityState.tags_.boundingRadius,
      gf.sim.VariableFlag.UPDATED_FREQUENTLY | gf.sim.VariableFlag.INTERPOLATED,
      gf.sim.SpatialEntityState.prototype.getBoundingRadius,
      gf.sim.SpatialEntityState.prototype.setBoundingRadius));
  variableList.push(new gf.sim.Variable.Vec3(
      gf.sim.SpatialEntityState.tags_.velocity,
      gf.sim.VariableFlag.UPDATED_FREQUENTLY | gf.sim.VariableFlag.PREDICTED,
      gf.sim.SpatialEntityState.prototype.getVelocity,
      gf.sim.SpatialEntityState.prototype.setVelocity));
};
