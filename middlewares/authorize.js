const authorize = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      req.flash("error_msg", "Access Denied");

      return res.redirect("/");
    }

    next();
  };
};

export default authorize;

// THE BEST
// export default (...permissions) => {
//   return async (req, res, next) => {
//     const user = req.user;

//     const perms = await user.getPermissions();

//     const names = perms.map((p) => p.name);

//     const allowed = permissions.some((p) => names.includes(p));

//     if (!allowed) {
//       return res.status(403).render("errors/403");
//     }

//     next();
//   };
// };
