goog.provide('blk.sim.ModelState');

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
 * Source: /tmp/claude-0/-home-claude/d7f6f00c-983c-5d25-8296-6ce61dcbf05e/scratchpad/src/repos/blk-game/src/blk/sim/model.simstate
 * @constructor
 * @extends {gf.sim.SpatialEntityState}
 * @param {!gf.sim.Entity} entity Entity that this object stores state for.
 * @param {gf.sim.VariableTable=} opt_variableTable A subclass's variable table.
 */
blk.sim.ModelState = function(entity, opt_variableTable) {
  var variableTable = opt_variableTable || gf.sim.EntityState.getVariableTable(
      blk.sim.ModelState.declareVariables, this);
  goog.base(this, entity, variableTable);

  /**
   * @private
   * @type {!string}
   */
  this.modelId_ = '';

  /**
   * @private
   * @type {number}
   */
  this.modelIdOrdinal_ = variableTable.getOrdinal(
      blk.sim.ModelState.tags_.modelId);

  /**
   * @private
   * @type {!number}
   */
  this.modelColor_ = 0x00000000;

  /**
   * @private
   * @type {number}
   */
  this.modelColorOrdinal_ = variableTable.getOrdinal(
      blk.sim.ModelState.tags_.modelColor);

  /**
   * @private
   * @type {!number}
   */
  this.attachPoint_ = 0;

  /**
   * @private
   * @type {number}
   */
  this.attachPointOrdinal_ = variableTable.getOrdinal(
      blk.sim.ModelState.tags_.attachPoint);
};
goog.inherits(blk.sim.ModelState, gf.sim.SpatialEntityState);


/**
 * @private
 * @type {!Object.<number>}
 */
blk.sim.ModelState.tags_ = {
  modelId: gf.sim.Variable.getUniqueTag(),
  modelColor: gf.sim.Variable.getUniqueTag(),
  attachPoint: gf.sim.Variable.getUniqueTag()
};


/**
 * Gets the value of modelId.
 * @return {!string} Current value.
 */
blk.sim.ModelState.prototype.getModelId = function() {
  return this.modelId_;
};


/**
 * Sets the value of modelId.
 * @param {!string} value New value.
 */
blk.sim.ModelState.prototype.setModelId = function(value) {
  if (this.modelId_ != value) {
    this.modelId_ = value;
    this.setVariableDirty(this.modelIdOrdinal_);
    
  }
};


/**
 * Gets the value of modelColor.
 * @return {!number} Current value.
 */
blk.sim.ModelState.prototype.getModelColor = function() {
  return this.modelColor_;
};


/**
 * Sets the value of modelColor.
 * @param {!number} value New value.
 */
blk.sim.ModelState.prototype.setModelColor = function(value) {
  if (this.modelColor_ != value) {
    this.modelColor_ = value;
    this.setVariableDirty(this.modelColorOrdinal_);
    
  }
};


/**
 * Gets the value of attachPoint.
 * @return {!number} Current value.
 */
blk.sim.ModelState.prototype.getAttachPoint = function() {
  return this.attachPoint_;
};


/**
 * Sets the value of attachPoint.
 * @param {!number} value New value.
 */
blk.sim.ModelState.prototype.setAttachPoint = function(value) {
  if (this.attachPoint_ != value) {
    this.attachPoint_ = value;
    this.setVariableDirty(this.attachPointOrdinal_);
    
  }
};


/**
 * @override
 */
blk.sim.ModelState.declareVariables = function(variableList) {
  gf.sim.SpatialEntityState.declareVariables(variableList);
  variableList.push(new gf.sim.Variable.String(
      blk.sim.ModelState.tags_.modelId,
      0,
      blk.sim.ModelState.prototype.getModelId,
      blk.sim.ModelState.prototype.setModelId));
  variableList.push(new gf.sim.Variable.Color(
      blk.sim.ModelState.tags_.modelColor,
      gf.sim.VariableFlag.UPDATED_FREQUENTLY | gf.sim.VariableFlag.INTERPOLATED,
      blk.sim.ModelState.prototype.getModelColor,
      blk.sim.ModelState.prototype.setModelColor));
  variableList.push(new gf.sim.Variable.Integer(
      blk.sim.ModelState.tags_.attachPoint,
      0,
      blk.sim.ModelState.prototype.getAttachPoint,
      blk.sim.ModelState.prototype.setAttachPoint));
};
