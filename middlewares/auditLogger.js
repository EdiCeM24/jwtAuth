import AuditService from "../services/AuditService.js";

export default (action, entity) => {
  return async (req, res, next) => {
    await AuditService.log(
      req.user.id,

      action,

      entity,

      req.params.id,

      req.ip,
    );

    next();
  };
};
