export const ROLES = {
  ADMIN: "ADMIN",
  USER: "USER",
};

/**
 * Middleware to restrict route access to specific roles.
 * Example usage: router.delete('/:id', restrictTo(ROLES.ADMIN), deleteHandler);
 */
export const restrictTo = (...allowedRoles) => {
  return (req, res, next) => {
    const userRole = req?.userData?.userRole;
    
    if (!userRole || !allowedRoles.includes(userRole)) {
      return res.status(403).json({ 
        error: "Forbidden: You do not have permission to perform this action" 
      });
    }
    
    next();
  };
};

/**
 * Utility to generate a database query scoped to the user's role.
 * Admins get unrestricted queries, while normal users are restricted to their own data.
 * 
 * @param {Object} user - The decoded user payload from JWT (req.userData)
 * @param {Object} baseQuery - The base MongoDB query obj (e.g. { _id: req.params.id })
 * @returns {Object} Scoped query object
 */
export const getScopedQuery = (user, baseQuery = {}) => {
  if (!user) return baseQuery;
  
  const isAdmin = user.userRole === ROLES.ADMIN;
  
  if (isAdmin) {
    return baseQuery;
  }
  
  return {
    ...baseQuery,
    createdBy: user.id,
  };
};
